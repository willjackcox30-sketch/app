import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { SERVICES } from "../data/services";
import { SITE } from "../data/site";
import BookingLookup from "./BookingLookup";

const LIGHT_SERVICES = ["Vehicle Inspections", "Engine Diagnostics"];

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const MORNING = ["08:00", "09:00", "10:00", "11:00"];
const SLOT_DEFS = [
  ...HOURS.map((h) => ({ key: h, label: h, time: h, half: MORNING.includes(h) ? "morning" : "afternoon" })),
  { key: "flexible", label: "Flexible", time: "Flexible", half: "flexible" },
];

const inputCls =
  "w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors duration-150 focus:border-electric focus:outline-none";
const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-silver";

const initial = {
  name: "",
  phone: "",
  email: "",
  vehicle_reg: "",
  vehicle_make_model: "",
  service: "",
  preferred_date: "",
  preferred_time: "Flexible",
  message: "",
};

export default function BookingForm({ defaultService = "", dark = false }) {
  const [form, setForm] = useState({ ...initial, service: defaultService });
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState(null);
  const [busy, setBusy] = useState(0);
  const [slots, setSlots] = useState(null);
  const [capacity, setCapacity] = useState(3);
  const [engineAvailable, setEngineAvailable] = useState(true);

  const fetchEngineState = () => {
    const m = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;
    axios
      .get(`${API}/availability`, { params: { month: m } })
      .then(({ data }) => {
        setEngineAvailable(data.engine_available !== false);
        if (data.engine_available === false) {
          setForm((f) => (f.service === "Engine Replacement" ? { ...f, service: "" } : f));
        }
      })
      .catch(() => {});
  };
  useEffect(fetchEngineState, []);
  const [showLookup, setShowLookup] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const lookupBlock = (
    <div className="mt-3 border-t border-white/10 pt-4">
      <button
        type="button"
        onClick={() => setShowLookup((v) => !v)}
        data-testid="booking-lookup-toggle"
        className="text-xs font-bold uppercase tracking-widest text-volt transition-colors duration-150 hover:text-white"
      >
        {showLookup ? "Hide booking lookup" : "Already booked? Check your booking"}
      </button>
      {showLookup && (
        <div className="mt-4">
          <BookingLookup />
        </div>
      )}
    </div>
  );

  const onDateChange = (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, preferred_date: v }));
    setBusy(0);
    setSlots(null);
    if (/^\d{4}-\d{2}/.test(v)) {
      axios
        .get(`${API}/availability`, { params: { month: v.slice(0, 7) } })
        .then(({ data }) => {
          setBusy((data.counts || {})[v] || 0);
          setCapacity(data.capacity || 3);
          setEngineAvailable(data.engine_available !== false);
          setSlots(data.slots && data.slots[v]
            ? data.slots[v]
            : { morning: { heavy: 0, light: 0 }, afternoon: { heavy: 0, light: 0 }, flexible: { heavy: 0, light: 0 } });
        })
        .catch(() => {});
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/booking`, form, { withCredentials: true });
      setReference(data.reference);
      fetchEngineState();
      toast.success(`Booking request received - reference ${data.reference}`);
    } catch (err) {
      const detail = err.response?.data?.detail;
      const msg =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail)
          ? detail.map((d) => d.msg).join(", ")
          : "Something went wrong. Please call us instead.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (reference) {
    return (
      <div className="flex flex-col items-start gap-4 border border-electric/50 bg-electric/10 p-8" data-testid="booking-success-panel">
        <CheckCircle2 className="h-10 w-10 text-electric" />
        <h3 className="text-2xl font-black italic uppercase">Request received</h3>
        <p className="text-sm leading-relaxed text-silver">
          Your booking reference is <span className="font-black text-white">{reference}</span>.
          We will confirm your appointment by phone or email shortly. If your request is
          urgent, call us now.
        </p>
        <button
          onClick={() => {
            setReference(null);
            setForm({ ...initial, service: defaultService });
          }}
          data-testid="booking-another-button"
          className="text-xs font-bold uppercase tracking-widest text-volt hover:text-white"
        >
          Make another booking
        </button>
        {lookupBlock}
      </div>
    );
  }

  return (
    <>
    <form onSubmit={submit} className="flex flex-col gap-4" data-testid="booking-form">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="bf-name">Full name *</label>
          <input id="bf-name" required minLength={2} className={inputCls} value={form.name} onChange={set("name")} placeholder="Alex Taylor" data-testid="booking-name-input" />
        </div>
        <div>
          <label className={labelCls} htmlFor="bf-phone">Phone *</label>
          <input id="bf-phone" required type="tel" minLength={7} className={inputCls} value={form.phone} onChange={set("phone")} placeholder="07123 456789" data-testid="booking-phone-input" />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="bf-email">Email *</label>
        <input id="bf-email" required type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="you@example.co.uk" data-testid="booking-email-input" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="bf-reg">Vehicle reg *</label>
          <input id="bf-reg" required className={`${inputCls} uppercase`} value={form.vehicle_reg} onChange={set("vehicle_reg")} placeholder="AB12 CDE" data-testid="booking-reg-input" />
        </div>
        <div>
          <label className={labelCls} htmlFor="bf-model">Make & model *</label>
          <input id="bf-model" required className={inputCls} value={form.vehicle_make_model} onChange={set("vehicle_make_model")} placeholder="BMW 320d M Sport" data-testid="booking-model-input" />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="bf-service">Service needed *</label>
        <select id="bf-service" required className={`${inputCls} appearance-none`} value={form.service} onChange={set("service")} data-testid="booking-service-select">
          <option value="" disabled className="bg-carbon">Select a service...</option>
          {SERVICES.map((s) => {
            const eliminated = s.slug === "engine-replacement" && !engineAvailable;
            return (
              <option key={s.slug} value={s.name} disabled={eliminated} className="bg-carbon">
                {eliminated ? "Engine Replacement - fully committed (call us)" : s.name}
              </option>
            );
          })}
          <option value="Not sure - please advise" className="bg-carbon">Not sure - please advise</option>
        </select>
        {!engineAvailable && (
          <p className="text-xs font-bold text-amber-300" data-testid="booking-engine-note">
            We can only take one engine job at a time - the diary is committed. Call {SITE.phoneDisplay} to discuss timing.
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="bf-date">Preferred date *</label>
          <input id="bf-date" required type="date" className={inputCls} value={form.preferred_date} onChange={onDateChange} min={new Date().toISOString().split("T")[0]} data-testid="booking-date-input" />
        </div>
        {busy > 0 && (
          <p className="text-xs font-bold text-volt sm:col-span-2" data-testid="booking-busy-hint">
            {busy} appointment{busy === 1 ? " is" : "s are"} already in the diary for this date - we'll plan around them.
          </p>
        )}
        <div className="sm:col-span-2">
          <span className={labelCls}>Preferred time slot</span>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" data-testid="booking-slots">
            {SLOT_DEFS.map(({ key, label, time, half }) => {
              const isLight = LIGHT_SERVICES.includes(form.service);
              const halfData = slots ? slots[half] || { heavy: 0, light: 0 } : null;
              const heavy = halfData ? halfData.heavy || 0 : null;
              const full = !isLight && heavy !== null && half !== "flexible" && heavy >= capacity;
              const tight = !isLight && heavy !== null && !full && half !== "flexible" && heavy === capacity - 1;
              const selected = form.preferred_time === time;
              const look = full
                ? "border-red-500/50 bg-red-500/10 text-red-300"
                : tight
                ? "border-amber-500/60 bg-amber-500/10 text-amber-200"
                : "border-emerald-500/50 bg-emerald-500/10 text-emerald-200";
              const statusText = halfData === null
                ? "Pick a date first"
                : isLight
                ? "Available"
                : full
                ? `${half === "morning" ? "Morning" : "Afternoon"} fully booked`
                : tight
                ? "Last slot - filling up"
                : "Available";
              return (
                <button
                  key={key}
                  type="button"
                  disabled={full}
                  onClick={() => setForm((f) => ({ ...f, preferred_time: time }))}
                  data-testid={`booking-slot-${key}`}
                  aria-pressed={selected}
                  title={full ? "Fully booked for heavy work - inspections and basic work can still book in" : undefined}
                  className={`flex flex-col items-start gap-0.5 border px-4 py-3 text-left transition-colors duration-150 ${look} ${full ? "cursor-not-allowed opacity-60" : "hover:border-electric"} ${selected ? "ring-2 ring-electric" : ""}`}
                >
                  <span className="text-sm font-bold">{label}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider" data-testid={`booking-slot-status-${key}`}>
                    {statusText}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="bf-message">Anything we should know?</label>
        <textarea id="bf-message" rows={3} className={inputCls} value={form.message} onChange={set("message")} placeholder="Symptoms, noises, warning lights..." data-testid="booking-message-input" />
      </div>
      <button
        type="submit"
        disabled={loading}
        data-testid="booking-submit-button"
        className="group relative flex items-center justify-center gap-2 bg-electric px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#3D6241] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {loading ? "Sending request..." : "Request appointment"}
      </button>
      <p className="text-xs leading-relaxed text-zinc-500">
        Times shown are preferences only - we confirm your exact slot by phone or email.
      </p>
    </form>
    {lookupBlock}
    </>
  );
}
