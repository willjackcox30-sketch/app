# Auth Testing — RevTech Autos

- Admin account: seeded on backend startup from backend/.env (ADMIN_EMAIL / ADMIN_PASSWORD). Credentials in /app/memory/test_credentials.md. Seed is create-if-missing only; it never overwrites an existing admin password.
- Login: POST /api/admin/login sets httpOnly access_token (15 min) + refresh_token (7 d) cookies, SameSite=none, Secure. Brute force: 5 fails per {ip}:{email} -> 15 min lockout via login_attempts collection.
- Check session: GET /api/admin/me (cookie or Bearer). Refresh: POST /api/admin/refresh. Logout: POST /api/admin/logout clears cookies.
- Protected: GET /api/admin/enquiries, PATCH /api/admin/enquiries/{booking|message}/{id} (status: new|in_progress|booked|closed).
- Verified 2026-11-14: bad password -> 401; good login -> cookies + user; /me OK; enquiries list OK; PATCH status OK; refresh OK; logout OK.

- Change password: POST /api/admin/change-password (auth required) {current_password, new_password min 8} — verifies current password, re-hashes with bcrypt. Verified 2026-11-14: wrong current -> 400; change -> success; old password 401 on login; new password 200; reverted to documented password afterwards.
