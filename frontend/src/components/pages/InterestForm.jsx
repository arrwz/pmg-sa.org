import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useLang } from "../site/lang";
import { PAGES } from "../../pagesContent";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { name: "", email: "", phone: "", city: "", field: "", link: "", notes: "" };

const Input = ({ id, kind, label, value, onChange, area }) => {
  const Tag = area ? "textarea" : "input";
  return (
    <label className="block">
      <span className="text-xs tracking-[0.2em] text-[#F5F0E9]/80">{label}</span>
      <Tag data-testid={`${kind}-input-${id}`} type={id === "email" ? "email" : "text"} rows={area ? 4 : undefined} value={value} onChange={(e) => onChange(id, e.target.value)}
        className="mt-3 w-full resize-none border-0 border-b border-[#C9A34A]/40 bg-transparent pb-3 text-lg text-white outline-none transition-colors duration-500 focus:border-[#C9A34A]" />
    </label>
  );
};

export const InterestForm = ({ kind, title, subject }) => {
  const { lang } = useLang();
  const f = PAGES[lang].form;
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.notes.trim()) { toast.error(f.req); return; }
    setBusy(true);
    const message = [`${f.city}: ${form.city}`, `${f.field}: ${form.field}`, `${f.link}: ${form.link}`, "", form.notes].join("\n");
    try {
      await axios.post(`${API}/contact`, { name: form.name, email: form.email, phone: form.phone, subject, message });
      toast.success(f.ok);
      setForm(EMPTY);
    } catch {
      toast.error(f.err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id={`${kind}-form`} className="bg-[#35204F] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-12">
        <h2 className="font-display text-3xl lg:text-5xl">{title}</h2>
        <span className="mt-5 block h-px w-24 bg-[#C9A34A]" />
        <form data-testid={`${kind}-form`} onSubmit={submit} className="mt-12 grid gap-10 sm:grid-cols-2">
          {["name", "email", "phone", "city", "field", "link"].map((k) => <Input key={k} id={k} kind={kind} label={f[k]} value={form[k]} onChange={set} />)}
          <div className="sm:col-span-2"><Input id="notes" kind={kind} area label={f.notes} value={form.notes} onChange={set} /></div>
          <button data-testid={`${kind}-submit-btn`} disabled={busy} className="btn-gold justify-self-start disabled:opacity-60">{busy ? f.sending : f.send}</button>
        </form>
      </div>
    </section>
  );
};
