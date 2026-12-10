import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

const Field = ({ id, label, value, onChange, type = "text", area }) => {
  const Tag = area ? "textarea" : "input";
  return (
    <label className="group block">
      <span className="text-xs tracking-[0.2em] uppercase text-[#D2C6E6]">{label}</span>
      <Tag data-testid={`contact-input-${id}`} type={type} rows={area ? 4 : undefined} value={value} onChange={(e) => onChange(id, e.target.value)} className="mt-3 w-full resize-none border-0 border-b border-[#F3CD6E]/40 bg-transparent pb-3 text-lg text-[#FBF8FD] outline-none transition-colors duration-500 focus:border-[#E0A526]" />
    </label>
  );
};

export const Contact = () => {
  const { t } = useLang();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { toast.error(t.req); return; }
    setBusy(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success(t.ok);
      setForm(EMPTY);
    } catch {
      toast.error(t.err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="bg-[#3D2178] py-24 text-[#FBF8FD] lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal><Overline light>{t.conOver}</Overline></Reveal>
          <Reveal delay={0.1}><h2 className="mt-6 font-display text-5xl lg:text-7xl">{t.conTitle}</h2></Reveal>
          <Reveal delay={0.2}><p className="mt-6 max-w-md text-[#D2C6E6]">{t.conSub}</p></Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 hidden aspect-square w-64 overflow-hidden rounded-full border border-[#E0A526]/40 p-2 lg:block">
              <img src="/media/ring.jpg" alt="" className="h-full w-full rounded-full object-cover" />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-7">
          <form data-testid="association-contact-form" onSubmit={submit} className="grid gap-10 sm:grid-cols-2">
            <Field id="name" label={t.f.name} value={form.name} onChange={set} />
            <Field id="email" type="email" label={t.f.email} value={form.email} onChange={set} />
            <Field id="phone" label={t.f.phone} value={form.phone} onChange={set} />
            <Field id="subject" label={t.f.subject} value={form.subject} onChange={set} />
            <div className="sm:col-span-2"><Field id="message" area label={t.f.message} value={form.message} onChange={set} /></div>
            <button data-testid="contact-submit-btn" disabled={busy} className="btn-gold justify-self-start disabled:opacity-60">{busy ? t.f.sending : t.f.send}</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
