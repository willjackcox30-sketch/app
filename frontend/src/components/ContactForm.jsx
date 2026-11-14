import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "w-full border-b border-white/20 bg-transparent px-1 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors duration-150 focus:border-electric focus:outline-none";
const labelCls = "mb-1 block text-xs font-bold uppercase tracking-wider text-silver";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/contact`, form, { withCredentials: true });
      setReference(data.reference);
      toast.success(`Message sent - reference ${data.reference}`);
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
      <div className="flex flex-col items-start gap-4 border border-electric/50 bg-electric/10 p-8" data-testid="contact-success-panel">
        <CheckCircle2 className="h-10 w-10 text-electric" />
        <h3 className="text-2xl font-black italic uppercase">Message sent</h3>
        <p className="text-sm leading-relaxed text-silver">
          Reference <span className="font-black text-white">{reference}</span>. We aim to reply
          within one working day - for anything urgent, call or WhatsApp us.
        </p>
        <button
          onClick={() => {
            setReference(null);
            setForm({ name: "", email: "", phone: "", message: "" });
          }}
          data-testid="contact-another-button"
          className="text-xs font-bold uppercase tracking-widest text-volt hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5" data-testid="contact-form">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="cf-name">Name *</label>
          <input id="cf-name" required minLength={2} className={inputCls} value={form.name} onChange={set("name")} placeholder="Your name" data-testid="contact-name-input" />
        </div>
        <div>
          <label className={labelCls} htmlFor="cf-phone">Phone</label>
          <input id="cf-phone" type="tel" className={inputCls} value={form.phone} onChange={set("phone")} placeholder="Optional" data-testid="contact-phone-input" />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="cf-email">Email *</label>
        <input id="cf-email" required type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="you@example.co.uk" data-testid="contact-email-input" />
      </div>
      <div>
        <label className={labelCls} htmlFor="cf-message">Message *</label>
        <textarea id="cf-message" required rows={4} minLength={5} className={inputCls} value={form.message} onChange={set("message")} placeholder="How can we help?" data-testid="contact-message-input" />
      </div>
      <button
        type="submit"
        disabled={loading}
        data-testid="contact-submit-button"
        className="flex items-center justify-center gap-2 border border-electric bg-electric px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#0052cc] disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
