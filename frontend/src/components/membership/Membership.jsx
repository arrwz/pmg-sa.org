import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useLang } from "../site/lang";
import { Reveal, Overline } from "../site/Reveal";
import { MemHero, MemCategories } from "./MemSections";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { name: "", email: "", phone: "", city: "", organization: "", activity: "", notes: "" };

const Field = ({ id, label, value, onChange, type = "text", area, full }) => {
  const Tag = area ? "textarea" : "input";
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-xs tracking-[0.2em] uppercase text-[#D2C6E6]">{label}</span>
      <Tag data-testid={`membership-input-${id}`} type={type} rows={area ? 3 : undefined} value={value} onChange={(e) => onChange(id, e.target.value)} className="mt-3 w-full resize-none border-0 border-b border-[#F3CD6E]/40 bg-transparent pb-3 text-lg text-[#FBF8FD] outline-none transition-colors duration-500 focus:border-[#E0A526]" />
    </label>
  );
};

export default function Membership() {
  const { t } = useLang();
  const m = t.mem;
  const [cat, setCat] = useState("regular");
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const apply = (id) => {
    setCat(id);
    const el = document.getElementById("apply");
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.6 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) { toast.error(m.req); return; }
    setBusy(true);
    try {
      await axios.post(`${API}/membership`, { ...form, category: cat });
      toast.success(m.ok);
      setForm(EMPTY);
    } catch {
      toast.error(m.err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="membership-page">
      <MemHero m={m} />
      <MemCategories m={m} onApply={apply} />
      <section id="apply" data-testid="membership-form-section" className="bg-[#1C0D38] py-24 lg:py-36">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <Reveal><Overline light>{m.formOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl text-[#FBF8FD] lg:text-6xl">{m.formTitle}</h2></Reveal>
            <Reveal delay={0.2}><p className="mt-6 text-[#D2C6E6]">{m.formSub}</p></Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-8">
            <form data-testid="membership-form" onSubmit={submit} className="grid gap-10 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <span className="text-xs tracking-[0.2em] uppercase text-[#D2C6E6]">{m.f.category}</span>
                <div className="mt-4 flex flex-wrap gap-3">
                  {Object.entries(m.cats).map(([id, c]) => (
                    <button type="button" key={id} data-testid={`membership-category-${id}`} onClick={() => setCat(id)} className={`px-6 py-3 text-sm transition-colors duration-500 ${cat === id ? "bg-[#E0A526] text-[#1C0D38]" : "border border-[#F3CD6E]/40 text-[#FBF8FD] hover:border-[#E0A526]"}`}>{c.name}</button>
                  ))}
                </div>
              </div>
              {["name", "email", "phone", "city", "organization", "activity"].map((k) => (
                <Field key={k} id={k} type={k === "email" ? "email" : "text"} label={m.f[k]} value={form[k]} onChange={set} />
              ))}
              <Field id="notes" area full label={m.f.notes} value={form.notes} onChange={set} />
              <button data-testid="membership-submit-btn" disabled={busy} className="btn-gold justify-self-start disabled:opacity-60">{busy ? m.f.sending : m.f.send}</button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
