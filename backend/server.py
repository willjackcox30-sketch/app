import logging
import os
import re
import uuid
import ipaddress
from datetime import datetime, timedelta, timezone
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

import bcrypt
import httpx
import jwt
from dotenv import load_dotenv
from bson import ObjectId
from fastapi import FastAPI, APIRouter, Depends, HTTPException, Query, Request
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]
FRONTEND_URL = os.environ["FRONTEND_URL"]
JWT_SECRET = os.environ["JWT_SECRET"]
ADMIN_EMAIL = os.environ["ADMIN_EMAIL"].strip().lower()
ADMIN_PASSWORD = os.environ["ADMIN_PASSWORD"]

OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "")
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO", "")

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger("revtech")

JWT_ALGORITHM = "HS256"
ENQUIRY_STATUSES = ("new", "in_progress", "booked", "closed")

INDEXES: dict[str, list[IndexModel]] = {
    "users": [IndexModel([("email", ASCENDING)], name="email", unique=True)],
    "login_attempts": [IndexModel([("identifier", ASCENDING)], name="identifier")],
    "bookings": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
        IndexModel([("status", ASCENDING)], name="status"),
        IndexModel([("preferred_date", ASCENDING)], name="preferred_date"),
    ],
    "contact_messages": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
        IndexModel([("status", ASCENDING)], name="status"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s): %s", collection, exc)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=15),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "refresh",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def set_auth_cookies(response, access_token: str, refresh_token: str) -> None:
    response.set_cookie(key="access_token", value=access_token, httponly=True, secure=True, samesite="none", max_age=900, path="/")
    response.set_cookie(key="refresh_token", value=refresh_token, httponly=True, secure=True, samesite="none", max_age=604800, path="/")


async def get_current_admin(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user or user.get("role") != "admin":
            raise HTTPException(status_code=401, detail="Not authenticated")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


def clean_doc(doc: dict) -> dict:
    return {k: v for k, v in doc.items() if k != "_id"}


# ---------------- Managed email (Emergent Resend proxy) ----------------

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    async with httpx.AsyncClient(timeout=30) as http_client:
        resp = await http_client.post(
            f"{EMAIL_BASE_URL}/api/v1/email/send",
            headers={"X-Email-Key": EMAIL_KEY},
            json=payload,
        )
    resp.raise_for_status()
    return resp.json().get("id")


def _email_shell(inner: str) -> str:
    return (
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:28px 12px;">'
        f'<tr><td align="center"><table role="presentation" width="560" cellpadding="0" cellspacing="0" '
        f'style="background:#ffffff;border-radius:6px;overflow:hidden;">'
        f'<tr><td style="background:#0066FF;padding:20px 28px;">'
        f'<span style="font-family:Arial,sans-serif;font-size:18px;font-weight:800;font-style:italic;color:#ffffff;">'
        f'{escape(EMAIL_FROM_NAME)}</span></td></tr>'
        f'<tr><td style="padding:28px;font-family:Arial,sans-serif;color:#18181b;font-size:14px;line-height:1.6;">'
        f"{inner}</td></tr>"
        f'<tr><td style="padding:16px 28px;border-top:1px solid #e4e4e7;font-family:Arial,sans-serif;'
        f'font-size:12px;color:#71717a;">Sent by {escape(EMAIL_FROM_NAME)} &mdash; North Somerset. '
        f"We never ask for your password or card details by email.</td></tr>"
        f"</table></td></tr></table>"
    )


def _row(label: str, value: str) -> str:
    return (
        f'<tr><td style="padding:6px 0;vertical-align:top;width:150px;font-family:Arial,sans-serif;'
        f'font-size:12px;color:#71717a;text-transform:uppercase;letter-spacing:0.08em;">{escape(label)}</td>'
        f'<td style="padding:6px 0;font-family:Arial,sans-serif;font-size:14px;color:#18181b;font-weight:600;">'
        f"{escape(value)}</td></tr>"
    )


def booking_alert_email(b: dict) -> tuple[str, str]:
    subject = f"New booking request {b['id']} - {b['service']}"
    rows = "".join([
        _row("Reference", b["id"]),
        _row("Customer", b["name"]),
        _row("Phone", b["phone"]),
        _row("Email", b["email"]),
        _row("Vehicle", f"{b['vehicle_make_model']} ({b['vehicle_reg']})"),
        _row("Service", b["service"]),
        _row("Preferred date", b["preferred_date"]),
        _row("Preferred time", b["preferred_time"]),
        _row("Message", b.get("message") or "-"),
        _row("Received", b["created_at"]),
    ])
    inner = (
        '<p style="margin:0 0 16px;">A new appointment booking request has been submitted on the website.</p>'
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0">{rows}</table>'
        '<p style="margin:16px 0 0;">Log in to the admin dashboard to manage this enquiry.</p>'
    )
    return subject, _email_shell(inner)


def contact_alert_email(m: dict) -> tuple[str, str]:
    subject = f"New website message from {m['name']}"
    rows = "".join([
        _row("Reference", m["id"]),
        _row("Name", m["name"]),
        _row("Email", m["email"]),
        _row("Phone", m.get("phone") or "-"),
        _row("Message", m["message"]),
        _row("Received", m["created_at"]),
    ])
    inner = (
        '<p style="margin:0 0 16px;">A new general message has been submitted via the contact form.</p>'
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0">{rows}</table>'
        '<p style="margin:16px 0 0;">Log in to the admin dashboard to manage this enquiry.</p>'
    )
    return subject, _email_shell(inner)


# ---------------- Models ----------------

class BookingCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=7, max_length=30)
    email: EmailStr
    vehicle_reg: str = Field(min_length=2, max_length=15)
    vehicle_make_model: str = Field(min_length=2, max_length=120)
    service: str = Field(min_length=2, max_length=80)
    preferred_date: str = Field(min_length=4, max_length=20)
    preferred_time: str = Field(min_length=2, max_length=30)
    message: str | None = Field(default=None, max_length=2000)


class ContactCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=30)
    message: str = Field(min_length=5, max_length=3000)


class StatusUpdate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    status: str


class LoginInput(BaseModel):
    model_config = ConfigDict(extra="ignore")
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class PasswordChange(BaseModel):
    model_config = ConfigDict(extra="ignore")
    current_password: str = Field(min_length=1, max_length=200)
    new_password: str = Field(min_length=8, max_length=200)


# ---------------- App ----------------

app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "RevTech Autos API running", "status": "ok"}


LIGHT_SERVICES = {"vehicle inspections", "engine diagnostics"}


def _half_day(preferred_time: str) -> str:
    t = (preferred_time or "").lower()
    hour = t[:2]
    if "morning" in t or (hour.isdigit() and hour < "12"):
        return "morning"
    if "afternoon" in t or (hour.isdigit() and "12" <= hour <= "16"):
        return "afternoon"
    return "flexible"


@api_router.post("/booking")
async def create_booking(input: BookingCreate):
    data = input.model_dump()
    data["vehicle_reg"] = re.sub(r"\s+", "", data["vehicle_reg"].upper())
    data["id"] = "RT-" + uuid.uuid4().hex[:8].upper()
    data["status"] = "new"
    data["created_at"] = datetime.now(timezone.utc).isoformat()

    half = _half_day(data["preferred_time"])
    light = data["service"].strip().lower() in LIGHT_SERVICES
    if data["service"].strip().lower() == "engine replacement":
        engine_active = await db.bookings.count_documents(
            {"service": {"$regex": "^engine replacement$", "$options": "i"}, "status": {"$ne": "closed"}}
        )
        if engine_active >= 1:
            raise HTTPException(
                status_code=409,
                detail="We can only commit to one engine job at a time - another is already in the diary. Please call us on 07348 442302 to discuss timing.",
            )
    if not light and half in ("morning", "afternoon"):
        capacity = int(os.environ.get("SLOT_CAPACITY", "3"))
        heavy_in = 0
        async for b in db.bookings.find(
            {"preferred_date": data["preferred_date"], "status": {"$ne": "closed"}},
            {"_id": 0, "preferred_time": 1, "service": 1},
        ):
            if (b.get("service") or "").strip().lower() in LIGHT_SERVICES:
                continue
            if _half_day(b.get("preferred_time") or "") == half:
                heavy_in += 1
        if heavy_in >= capacity:
            raise HTTPException(
                status_code=409,
                detail=f"Our {half} is fully booked ({heavy_in} vehicles already in). Try the {('afternoon' if half == 'morning' else 'morning')}, Flexible, or call us on 07348 442302.",
            )

    await db.bookings.insert_one(data)

    email_sent = False
    if OWNER_EMAIL:
        try:
            subject, html = booking_alert_email(data)
            await send_email(to=OWNER_EMAIL, subject=subject, html=html)
            email_sent = True
        except Exception as exc:
            logger.error("Booking alert email failed: %s", exc)

    return {"success": True, "reference": data["id"], "email_alert_sent": email_sent}


@api_router.post("/contact")
async def create_contact(input: ContactCreate):
    data = input.model_dump()
    data["id"] = "MSG-" + uuid.uuid4().hex[:8].upper()
    data["status"] = "new"
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contact_messages.insert_one(data)

    email_sent = False
    if OWNER_EMAIL:
        try:
            subject, html = contact_alert_email(data)
            await send_email(to=OWNER_EMAIL, subject=subject, html=html)
            email_sent = True
        except Exception as exc:
            logger.error("Contact alert email failed: %s", exc)

    return {"success": True, "reference": data["id"], "email_alert_sent": email_sent}


@api_router.get("/availability")
async def availability(month: str = Query(..., pattern=r"^\d{4}-\d{2}$")):
    capacity = int(os.environ.get("SLOT_CAPACITY", "3"))
    hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"]
    counts: dict[str, int] = {}
    slots: dict[str, dict[str, int]] = {}
    cursor = db.bookings.find(
        {"preferred_date": {"$regex": f"^{month}", "$options": "i"}, "status": {"$ne": "closed"}},
        {"_id": 0, "preferred_date": 1, "preferred_time": 1, "service": 1},
    )
    async for b in cursor:
        d = b.get("preferred_date")
        if not d:
            continue
        counts[d] = counts.get(d, 0) + 1
        day = slots.setdefault(d, {
            "morning": {"heavy": 0, "light": 0},
            "afternoon": {"heavy": 0, "light": 0},
            "flexible": {"heavy": 0, "light": 0},
        })
        half = _half_day(b.get("preferred_time") or "")
        kind = "light" if (b.get("service") or "").strip().lower() in LIGHT_SERVICES else "heavy"
        day[half][kind] += 1
    engine_active = await db.bookings.count_documents(
        {"service": {"$regex": "^engine replacement$", "$options": "i"}, "status": {"$ne": "closed"}}
    )
    return {"month": month, "capacity": capacity, "hours": hours, "counts": counts, "slots": slots, "engine_available": engine_active == 0}


@api_router.get("/booking/lookup")
async def booking_lookup(
    ref: str = Query(..., min_length=6, max_length=20),
    reg: str = Query(..., min_length=2, max_length=15),
):
    doc = await db.bookings.find_one(
        {"id": ref.strip().upper(), "vehicle_reg": re.sub(r"\s+", "", reg.strip().upper())},
        {"_id": 0},
    )
    if not doc:
        raise HTTPException(status_code=404, detail="No booking found for that reference and registration")
    return {
        "reference": doc["id"],
        "service": doc["service"],
        "vehicle": f"{doc['vehicle_make_model']} ({doc['vehicle_reg']})",
        "preferred_date": doc["preferred_date"],
        "preferred_time": doc["preferred_time"],
        "status": doc["status"],
        "created_at": doc["created_at"],
    }


# ---------------- Admin auth ----------------

async def check_lockout(identifier: str) -> None:
    attempt = await db.login_attempts.find_one({"identifier": identifier}, {"_id": 0})
    if attempt and attempt.get("locked_until"):
        locked_until = datetime.fromisoformat(attempt["locked_until"])
        if datetime.now(timezone.utc) < locked_until:
            raise HTTPException(status_code=429, detail="Too many failed attempts. Try again in 15 minutes.")


async def record_failed_login(identifier: str) -> None:
    attempt = await db.login_attempts.find_one({"identifier": identifier}, {"_id": 0})
    now = datetime.now(timezone.utc)
    if attempt:
        fails = attempt.get("fails", 0) + 1
    else:
        fails = 1
    update = {"fails": fails, "last_failed": now.isoformat()}
    if fails >= 5:
        update["locked_until"] = (now + timedelta(minutes=15)).isoformat()
        update["fails"] = 0
    await db.login_attempts.update_one({"identifier": identifier}, {"$set": update}, upsert=True)


@api_router.post("/admin/login")
async def admin_login(input: LoginInput, request: Request):
    email = input.email.strip().lower()
    ip = request.client.host if request.client else "unknown"
    identifier = f"{ip}:{email}"
    await check_lockout(identifier)

    user = await db.users.find_one({"email": email})
    if not user or not verify_password(input.password, user.get("password_hash", "")):
        await record_failed_login(identifier)
        raise HTTPException(status_code=401, detail="Invalid email or password")

    await db.login_attempts.delete_one({"identifier": identifier})
    user_id = str(user["_id"])
    access_token = create_access_token(user_id, email)
    refresh_token = create_refresh_token(user_id)
    response_data = {"email": email, "name": user.get("name", "Admin"), "role": user.get("role", "admin")}
    response = JSONResponse(content=response_data)
    set_auth_cookies(response, access_token, refresh_token)
    return response


@api_router.post("/admin/refresh")
async def admin_refresh(request: Request):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user or user.get("role") != "admin":
            raise HTTPException(status_code=401, detail="Not authenticated")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expired, please sign in again")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    access_token = create_access_token(str(user["_id"]), user["email"])
    response = JSONResponse(content={"success": True})
    response.set_cookie(key="access_token", value=access_token, httponly=True, secure=True, samesite="none", max_age=900, path="/")
    return response


@api_router.post("/admin/logout")
async def admin_logout():
    response = JSONResponse(content={"success": True})
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return response


@api_router.get("/admin/me")
async def admin_me(user: dict = Depends(get_current_admin)):
    return {"email": user["email"], "name": user.get("name", "Admin"), "role": user["role"]}


@api_router.post("/admin/change-password")
async def admin_change_password(input: PasswordChange, user: dict = Depends(get_current_admin)):
    record = await db.users.find_one({"_id": ObjectId(user["_id"])})
    if not record or not verify_password(input.current_password, record.get("password_hash", "")):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    if input.current_password == input.new_password:
        raise HTTPException(status_code=422, detail="New password must be different from the current one")
    await db.users.update_one(
        {"_id": record["_id"]},
        {"$set": {"password_hash": hash_password(input.new_password)}},
    )
    return {"success": True}


# ---------------- Admin enquiries ----------------

@api_router.get("/admin/enquiries")
async def admin_enquiries(user: dict = Depends(get_current_admin)):
    bookings = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).limit(200).to_list(200)
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).limit(200).to_list(200)
    stats = {
        "bookings_total": len(bookings),
        "bookings_new": sum(1 for b in bookings if b.get("status") == "new"),
        "messages_total": len(messages),
        "messages_new": sum(1 for m in messages if m.get("status") == "new"),
    }
    return {"bookings": bookings, "messages": messages, "stats": stats}


@api_router.patch("/admin/enquiries/{enquiry_type}/{enquiry_id}")
async def update_enquiry(enquiry_type: str, enquiry_id: str, input: StatusUpdate, user: dict = Depends(get_current_admin)):
    if input.status not in ENQUIRY_STATUSES:
        raise HTTPException(status_code=422, detail="Invalid status")
    collection = {"booking": "bookings", "message": "contact_messages"}.get(enquiry_type)
    if not collection:
        raise HTTPException(status_code=404, detail="Unknown enquiry type")
    result = await db[collection].update_one({"id": enquiry_id}, {"$set": {"status": input.status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return {"success": True, "id": enquiry_id, "status": input.status}


async def seed_admin(db) -> None:
    existing = await db.users.find_one({"email": ADMIN_EMAIL})
    if existing is None:
        await db.users.insert_one({
            "email": ADMIN_EMAIL,
            "password_hash": hash_password(ADMIN_PASSWORD),
            "name": "RevTech Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info("Admin account seeded for %s", ADMIN_EMAIL)


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "OPTIONS"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup():
    await seed_admin(db)
    await ensure_indexes()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
