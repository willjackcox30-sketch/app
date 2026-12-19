import { useState } from "react";
import axios from "axios";
import { Loader2, CalendarCheck } from "lucide-react";
import { STATUS_LABELS, STATUS_STYLES } from "./DiaryView";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function BookingLookup() {
  const [ref, setRef] = useState("");
  const [reg, setReg] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`${API}/booking/lookup`, {
        params: { ref: ref.trim(), reg: reg.trim() },
      });
      setResult(data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "No booking found for that reference and registration. Check both and try again."
          : "Something went wrong. Please call the workshop."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-white/10 bg-steel p-6 sm:p-8" data-testid="booking-lookup-panel">
      <h3 className="text-xl font-black italic uppercase">Check your booking</h3>
      <p className="mt-2 text-sm leading-relaxed text-smoketext">
        Enter the reference from your confirmation (looks like RT-XXXXXX) together with
        your vehicle registration to see where your booking sits in the diary.
      </p>
      <form onSubmit={submit} className="mt-5 flex flex-col gap-4 sm:flex-row" data-testid="booking-lookup-form">
        <input
          required
          placeholder="RT-XXXXXX"
          value={ref}
          onChange={(e) => setRef(e.target.value)}
          data-testid="lookup-ref-input"
          aria-label="Booking reference"
          className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm uppercase text-white placeholder:text-zinc-500 transition-colors duration-150 focus:border-electric focus:outline-none"
        />
        <input
          required
          placeholder="Vehicle reg"
          value={reg}
          onChange={(e) => setReg(e.target.value)}
          data-testid="lookup-reg-input"
          aria-label="Vehicle registration"
          className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm uppercase text-white placeholder:text-zinc-500 transition-colors duration-150 focus:border-electric focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          data-testid="lookup-submit-button"
          className="flex items-center justify-center gap-2 bg-electric px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#3D6241] disabled:opacity-60"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <CalendarCheck size={14} />}
          Check
        </button>
      </form>

      {error && (
        <p className="mt-4 border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300" data-testid="lookup-error">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-5 border border-electric/50 bg-electric/10 p-5" data-testid="lookup-result-panel">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-lg font-black italic uppercase text-white">{result.service}</p>
            <span className={`border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[result.status] || ""}`}>
              {STATUS_LABELS[result.status] || result.status}
            </span>
          </div>
          <p className="mt-2 text-sm text-silver">
            {result.vehicle} - requested {result.preferred_date}, {result.preferred_time}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
            Reference {result.reference}. Statuses update as the workshop works through the diary -
            for live updates on the day, call or WhatsApp us.
          </p>
        </div>
      )}
    </div>
  );
}
