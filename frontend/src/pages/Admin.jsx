import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, LogOut, RefreshCw, ChevronDown, MessageSquare, CalendarClock, KeyRound } from "lucide-react";
import { LogoMark } from "../components/Logo";
import DiaryView from "../components/DiaryView";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const STATUS_OPTIONS = ["new", "in_progress", "booked", "closed"];
const STATUS_LABELS = { new: "New", in_progress: "In progress", booked: "Booked", closed: "Closed" };
const STATUS_STYLES = {
  new: "bg-electric/20 text-volt border-electric/50",
  in_progress: "bg-amber-500/15 text-amber-400 border-amber-500/40",
  booked: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  closed: "bg-zinc-500/15 text-zinc-400 border-zinc-500/40",
};

const formatApiErrorDetail = (detail) => {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).filter(Boolean).join(", ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
};

const fmtDate = (iso) => {
  try {
    return new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  } catch {
    return iso || "";
  }
};

function LoginView({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/admin/login`, { email, password }, { withCredentials: true });
      onLogin(data);
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-night p-5">
      <form onSubmit={submit} className="w-full max-w-sm border border-white/10 bg-steel p-8" data-testid="admin-login-form">
        <div className="flex items-center gap-3">
          <LogoMark className="h-10 w-10" />
          <div>
            <p className="font-black italic uppercase">Staff login</p>
            <p className="text-[10px] font-bold uppercase tracking-widest2 text-electric">RevTech Autos</p>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid="admin-email-input"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-electric focus:outline-none"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            data-testid="admin-password-input"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-electric focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            data-testid="admin-login-submit-button"
            className="flex items-center justify-center gap-2 bg-electric px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#0053D8] disabled:opacity-60"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            Sign in
          </button>
        </div>
      </form>
    </div>
  );
}

function EnquiryRow({ type, item, expanded, onToggle, onStatusChange }) {
  const isBooking = type === "booking";
  return (
    <div className="border-b border-white/10" data-testid={`admin-enquiry-row-${item.id}`}>
      <button onClick={() => onToggle(item.id)} className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-white/5" data-testid="admin-enquiry-toggle">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center border ${isBooking ? "border-electric/50 text-electric" : "border-volt/50 text-volt"}`}>
          {isBooking ? <CalendarClock size={15} /> : <MessageSquare size={15} />}
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-white">{item.name}</span>
            <span className="text-xs text-zinc-500">{item.id}</span>
            <span className={`border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[item.status] || ""}`}>
              {STATUS_LABELS[item.status] || item.status}
            </span>
          </span>
          <span className="mt-0.5 block truncate text-xs text-smoketext">
            {isBooking
              ? `${item.service} - ${item.vehicle_make_model} (${item.vehicle_reg}) - ${item.preferred_date}`
              : item.message}
          </span>
        </span>
        <span className="flex items-center gap-3 text-xs text-zinc-500">
          {fmtDate(item.created_at)}
          <ChevronDown size={14} className={`text-electric transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
        </span>
      </button>

      {expanded && (
        <div className="border-t border-white/10 bg-black/40 px-5 py-5" data-testid="admin-enquiry-detail">
          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Phone</p>
              <a href={`tel:${item.phone}`} className="mt-1 block font-bold text-white hover:text-volt" data-testid="admin-enquiry-phone">{item.phone || "-"}</a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Email</p>
              <a href={`mailto:${item.email}`} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all font-bold text-white hover:text-volt" data-testid="admin-enquiry-email">{item.email}</a>
            </div>
            {isBooking && (
              <>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Vehicle</p>
                  <p className="mt-1 font-bold text-white">{item.vehicle_make_model} - {item.vehicle_reg}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Preferred</p>
                  <p className="mt-1 font-bold text-white">{item.preferred_date} - {item.preferred_time}</p>
                </div>
              </>
            )}
          </div>
          {!isBooking && item.phone && null}
          {(!isBooking || item.message) && (
            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Message</p>
              <p className="mt-1 text-sm leading-relaxed text-silver" data-testid="admin-enquiry-message">{item.message || "-"}</p>
            </div>
          )}
          <div className="mt-5">
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Status</p>
            <select
              value={item.status}
              onChange={(e) => onStatusChange(type, item.id, e.target.value)}
              data-testid="admin-enquiry-status-select"
              className="border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white focus:border-electric focus:outline-none"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s} className="bg-carbon">{STATUS_LABELS[s]}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const [user, setUser] = useState(null); // null = checking, false = signed out
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("all");
  const [expanded, setExpanded] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [pw0, setPw0] = useState("");
  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  const changePassword = async (e) => {
    e.preventDefault();
    if (pw1 !== pw2) {
      toast.error("New passwords do not match");
      return;
    }
    if (pw1.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    setPwLoading(true);
    try {
      await axios.post(`${API}/admin/change-password`, { current_password: pw0, new_password: pw1 }, { withCredentials: true });
      toast.success("Password updated - use it next time you sign in");
      setShowPw(false);
      setPw0("");
      setPw1("");
      setPw2("");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setPwLoading(false);
    }
  };

  const loadEnquiries = useCallback(async () => {
    try {
      const { data: d } = await axios.get(`${API}/admin/enquiries`, { withCredentials: true });
      setData(d);
    } catch (err) {
      if (err.response?.status === 401) {
        setUser(false);
        return;
      }
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data: me } = await axios.get(`${API}/admin/me`, { withCredentials: true });
        setUser(me);
        await loadEnquiries();
      } catch {
        try {
          await axios.post(`${API}/admin/refresh`, {}, { withCredentials: true });
          const { data: me } = await axios.get(`${API}/admin/me`, { withCredentials: true });
          setUser(me);
          await loadEnquiries();
        } catch {
          setUser(false);
        }
      }
    })();
  }, [loadEnquiries]);

  const onStatusChange = async (type, id, status) => {
    try {
      await axios.patch(`${API}/admin/enquiries/${type}/${id}`, { status }, { withCredentials: true });
      setData((d) => ({
        ...d,
        bookings: d.bookings.map((b) => (type === "booking" && b.id === id ? { ...b, status } : b)),
        messages: d.messages.map((m) => (type === "message" && m.id === id ? { ...m, status } : m)),
        stats: {
          ...d.stats,
          bookings_new: d.bookings.filter((b) => (type === "booking" && b.id === id ? status : b.status) === "new").length,
          messages_new: d.messages.filter((m) => (type === "message" && m.id === id ? status : m.status) === "new").length,
        },
      }));
      toast.success(`Marked ${STATUS_LABELS[status]}`);
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    }
  };

  const logout = async () => {
    await axios.post(`${API}/admin/logout`, {}, { withCredentials: true });
    setUser(false);
  };

  if (user === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-night">
        <Loader2 size={28} className="animate-spin text-electric" data-testid="admin-loading-spinner" />
      </div>
    );
  }

  if (user === false) return <LoginView onLogin={async (u) => { setUser(u); await loadEnquiries(); }} />;

  const showBookings = tab === "all" || tab === "bookings";
  const showMessages = tab === "all" || tab === "messages";

  return (
    <div className="min-h-screen bg-night font-display text-white" data-testid="admin-dashboard">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <LogoMark className="h-8 w-8" />
            <div>
              <p className="text-sm font-black italic uppercase leading-none">Enquiries dashboard</p>
              <p className="text-[10px] font-bold uppercase tracking-widest2 text-electric">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPw((v) => !v)}
              data-testid="admin-change-password-button"
              className="flex items-center gap-2 border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-silver transition-colors duration-150 hover:border-electric hover:text-white"
            >
              <KeyRound size={13} /> Password
            </button>
            <button
              onClick={loadEnquiries}
              data-testid="admin-refresh-button"
              className="flex items-center gap-2 border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-silver transition-colors duration-150 hover:border-electric hover:text-white"
            >
              <RefreshCw size={13} /> Refresh
            </button>
            <button
              onClick={logout}
              data-testid="admin-logout-button"
              className="flex items-center gap-2 border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-silver transition-colors duration-150 hover:border-red-500 hover:text-white"
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      </header>

      {showPw && (
        <div className="border-b border-white/10 bg-carbon">
          <form onSubmit={changePassword} className="mx-auto flex max-w-7xl flex-wrap items-end gap-3 px-5 py-4" data-testid="admin-password-form">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Current password</p>
              <input
                type="password"
                required
                value={pw0}
                onChange={(e) => setPw0(e.target.value)}
                data-testid="admin-current-password-input"
                className="w-52 border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-electric focus:outline-none"
              />
            </div>
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">New password (min 8)</p>
              <input
                type="password"
                required
                minLength={8}
                value={pw1}
                onChange={(e) => setPw1(e.target.value)}
                data-testid="admin-new-password-input"
                className="w-52 border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-electric focus:outline-none"
              />
            </div>
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Repeat new password</p>
              <input
                type="password"
                required
                minLength={8}
                value={pw2}
                onChange={(e) => setPw2(e.target.value)}
                data-testid="admin-confirm-password-input"
                className="w-52 border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:border-electric focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={pwLoading}
              data-testid="admin-password-submit-button"
              className="flex items-center gap-2 bg-electric px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#0053D8] disabled:opacity-60"
            >
              {pwLoading ? <Loader2 size={13} className="animate-spin" /> : <KeyRound size={13} />} Update
            </button>
          </form>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Booking requests", value: data?.stats?.bookings_total ?? 0, testid: "admin-stat-bookings-total" },
            { label: "New bookings", value: data?.stats?.bookings_new ?? 0, testid: "admin-stat-bookings-new" },
            { label: "Messages", value: data?.stats?.messages_total ?? 0, testid: "admin-stat-messages-total" },
            { label: "New messages", value: data?.stats?.messages_new ?? 0, testid: "admin-stat-messages-new" },
          ].map((s) => (
            <div key={s.label} className="border border-white/10 bg-steel p-5" data-testid={s.testid}>
              <p className="text-3xl font-black italic text-white">{s.value}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-smoketext">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2" data-testid="admin-filter-tabs">
          {[
            { key: "all", label: "All" },
            { key: "bookings", label: "Booking requests" },
            { key: "messages", label: "Messages" },
            { key: "diary", label: "Diary" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              data-testid={`admin-tab-${t.key}`}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-150 ${
                tab === t.key ? "bg-electric text-white" : "border border-white/15 text-smoketext hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "diary" && <DiaryView bookings={data?.bookings ?? []} onStatusChange={onStatusChange} />}

        <div className={`mt-6 border border-white/10 bg-steel ${tab === "diary" ? "hidden" : ""}`}>
          {showBookings && (
            <section>
              <h2 className="border-b border-white/10 bg-black/40 px-5 py-3 text-xs font-bold uppercase tracking-widest text-volt">
                Booking requests ({data?.bookings?.length ?? 0})
              </h2>
              {(data?.bookings?.length ?? 0) === 0 ? (
                <p className="px-5 py-8 text-sm text-zinc-500" data-testid="admin-empty-bookings">No booking requests yet.</p>
              ) : (
                data.bookings.map((b) => (
                  <EnquiryRow key={b.id} type="booking" item={b} expanded={expanded === b.id} onToggle={(id) => setExpanded((e) => (e === id ? null : id))} onStatusChange={onStatusChange} />
                ))
              )}
            </section>
          )}
          {showMessages && (
            <section>
              <h2 className="border-b border-white/10 bg-black/40 px-5 py-3 text-xs font-bold uppercase tracking-widest text-volt">
                Contact messages ({data?.messages?.length ?? 0})
              </h2>
              {(data?.messages?.length ?? 0) === 0 ? (
                <p className="px-5 py-8 text-sm text-zinc-500" data-testid="admin-empty-messages">No messages yet.</p>
              ) : (
                data.messages.map((m) => (
                  <EnquiryRow key={m.id} type="message" item={m} expanded={expanded === m.id} onToggle={(id) => setExpanded((e) => (e === id ? null : id))} onStatusChange={onStatusChange} />
                ))
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
