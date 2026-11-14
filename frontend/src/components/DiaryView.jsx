import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

export const STATUS_LABELS = { new: "New", in_progress: "In progress", booked: "Booked", closed: "Closed" };
export const STATUS_STYLES = {
  new: "bg-electric/20 text-volt border-electric/50",
  in_progress: "bg-amber-500/15 text-amber-400 border-amber-500/40",
  booked: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  closed: "bg-zinc-500/15 text-zinc-400 border-zinc-500/40",
};

const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const pad = (n) => String(n).padStart(2, "0");
const keyOf = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;

export default function DiaryView({ bookings, onStatusChange }) {
  const now = new Date();
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [selected, setSelected] = useState(keyOf(now.getFullYear(), now.getMonth(), now.getDate()));
  const [openId, setOpenId] = useState(null);

  const byDate = useMemo(() => {
    const map = {};
    for (const b of bookings) {
      const d = (b.preferred_date || "").slice(0, 10);
      if (!d) continue;
      (map[d] = map[d] || []).push(b);
    }
    return map;
  }, [bookings]);

  const first = new Date(ym.y, ym.m, 1);
  const startPad = (first.getDay() + 6) % 7;
  const total = new Date(ym.y, ym.m + 1, 0).getDate();
  const cells = [...Array(startPad).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  const monthName = first.toLocaleString("en-GB", { month: "long", year: "numeric" });

  const move = (delta) => {
    const nd = new Date(ym.y, ym.m + delta, 1);
    setYm({ y: nd.getFullYear(), m: nd.getMonth() });
  };

  const dayBookings = (byDate[selected] || [])
    .slice()
    .sort((a, b) => (a.preferred_time || "").localeCompare(b.preferred_time || ""));

  return (
    <div className="border border-white/10 bg-steel" data-testid="admin-diary">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/40 px-5 py-3">
        <div className="flex items-center gap-3">
          <button onClick={() => move(-1)} data-testid="diary-prev-month" aria-label="Previous month" className="border border-white/15 px-3 py-1 text-sm text-silver transition-colors duration-150 hover:text-white">‹</button>
          <p className="text-sm font-bold uppercase tracking-widest text-volt">{monthName}</p>
          <button onClick={() => move(1)} data-testid="diary-next-month" aria-label="Next month" className="border border-white/15 px-3 py-1 text-sm text-silver transition-colors duration-150 hover:text-white">›</button>
        </div>
        <p className="text-xs text-zinc-500">Appointment diary - day counts from booking requests</p>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-7 gap-1.5">
          {DOW.map((d) => (
            <div key={d} className="pb-1 text-center text-[10px] font-bold uppercase tracking-wider text-zinc-500">{d}</div>
          ))}
          {cells.map((d, i) => {
            if (!d) return <div key={`empty-${i}`} />;
            const k = keyOf(ym.y, ym.m, d);
            const items = byDate[k] || [];
            const open = items.filter((b) => b.status !== "closed").length;
            const isSel = k === selected;
            return (
              <button
                key={k}
                onClick={() => setSelected(k)}
                data-testid={`diary-day-${k}`}
                className={`relative flex h-16 flex-col items-center justify-center border text-sm transition-colors duration-150 ${
                  isSel ? "border-electric bg-electric/15 text-white" : "border-white/10 text-smoketext hover:border-electric/50 hover:text-white"
                }`}
              >
                {d}
                {(() => {
                  const booked = items.filter((b) => b.status === "booked").length;
                  const pending = items.filter((b) => b.status === "new" || b.status === "in_progress").length;
                  return (
                    <>
                      {booked > 0 && <span className="mt-0.5 rounded-full bg-emerald-500 px-1.5 text-[10px] font-bold text-white" data-testid={`diary-count-${k}`}>{booked} booked</span>}
                      {pending > 0 && <span className="mt-0.5 rounded-full border border-amber-500/70 px-1.5 text-[10px] font-bold text-amber-300" data-testid={`diary-pending-${k}`}>+{pending}</span>}
                    </>
                  );
                })()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/30 p-5" data-testid="diary-day-panel">
        <p className="text-xs font-bold uppercase tracking-widest text-volt">
          {selected.split("-").reverse().join("/")} - {dayBookings.length} appointment{dayBookings.length === 1 ? "" : "s"}
          <span className="ml-2 font-medium normal-case tracking-normal text-zinc-500">- tap an appointment to open it</span>
        </p>
        {(() => {
          const renderItem = (b) => {
            const open = openId === b.id;
            return (
              <div key={b.id} className="border border-white/10 bg-night" data-testid={`diary-item-${b.id}`}>
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                  <button
                    onClick={() => setOpenId(open ? null : b.id)}
                    className="min-w-0 cursor-pointer text-left"
                    data-testid="diary-item-open"
                  >
                    <p className="text-sm font-bold text-white">
                      {b.preferred_time} - {b.name} <span className="ml-2 text-xs text-zinc-500">{b.id}</span>
                    </p>
                    <p className="text-xs text-smoketext">
                      {b.service} - {b.vehicle_make_model} ({b.vehicle_reg}) - {b.phone}
                    </p>
                  </button>
                  <div className="flex items-center gap-3">
                    <select
                      value={b.status}
                      onChange={(e) => onStatusChange("booking", b.id, e.target.value)}
                      data-testid="diary-status-select"
                      aria-label={`Status for ${b.id}`}
                      className="border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white focus:border-electric focus:outline-none"
                    >
                      {Object.entries(STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k} className="bg-carbon">{v}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className={`text-electric transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                  </div>
                </div>
                {open && (
                  <div className="border-t border-white/10 px-4 py-4 text-sm" data-testid="diary-item-detail">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Email</p>
                    <a href={`mailto:${b.email}`} target="_blank" rel="noopener noreferrer" className="block break-all font-bold text-white transition-colors duration-150 hover:text-volt">{b.email}</a>
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Message</p>
                    <p className="mt-1 leading-relaxed text-silver">{b.message || "-"}</p>
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Received</p>
                    <p className="mt-1 text-silver">{new Date(b.created_at).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
                  </div>
                )}
              </div>
            );
          };
          const bookedList = dayBookings.filter((b) => b.status === "booked");
          const pendingList = dayBookings.filter((b) => b.status === "new" || b.status === "in_progress");
          return (
            <div className="mt-4 flex flex-col gap-5">
              {dayBookings.length === 0 && (
                <p className="text-sm text-zinc-500" data-testid="diary-empty-day">No appointments in the diary for this day.</p>
              )}
              {bookedList.length > 0 && (
                <section data-testid="diary-section-booked">
                  <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-emerald-400">Booked - confirmed</p>
                  <div className="flex flex-col gap-3">{bookedList.map(renderItem)}</div>
                </section>
              )}
              {pendingList.length > 0 && (
                <section data-testid="diary-section-pending">
                  <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-volt">Awaiting confirmation</p>
                  <div className="flex flex-col gap-3">{pendingList.map(renderItem)}</div>
                </section>
              )}
              {dayBookings.length > 0 && bookedList.length + pendingList.length === 0 && (
                <p className="text-sm text-zinc-500">Closed appointments stay in the enquiries list.</p>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
