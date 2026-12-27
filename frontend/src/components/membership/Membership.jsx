import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useLang } from "../site/lang";
import { Reveal, Overline } from "../site/Reveal";
import { MemHero, MemCategories } from "./MemSections";
import { MemFields, EMPTY, validate } from "./MemFields";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Membership() {
  const { t } = useLang();
  const m = t.mem;
  const [cat, setCat] = useState("regular");
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [errs, setErrs] = useState({});
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrs((e) => ({ ...e, [k]: false })); };

  const apply = (id) => {
    setCat(id);
    const el = document.getElementById("apply");
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.6 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrs(found);
    if (Object.keys(found).length) { toast.error(m.req); return; }
    setBusy(true);
    try {
      await axios.post(`${API}/membership`, { ...form, phone: form.phone.replace(/\s/g, ""), category: cat });
      toast.success(m.ok);
      setForm(EMPTY);
    } catch (err) {
      const d = err.response?.data?.detail;
      if (Array.isArray(d)) setErrs(Object.fromEntries(d.map((x) => [x?.loc?.[1], true])));
      toast.error(m.err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="membership-page">
      <MemHero m={m} />
      <MemCategories m={m} onApply={apply} />
      <section id="apply" data-testid="membership-form-section" className="bg-[#211037] py-24 lg:py-36">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <Reveal><Overline light>{m.formOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl text-[#F5F0E9] lg:text-6xl">{m.formTitle}</h2></Reveal>
            <Reveal delay={0.2}><p className="mt-6 text-[#F5F0E9]/80">{m.formSub}</p></Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-8">
            <form data-testid="membership-form" onSubmit={submit} className="grid gap-10 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <span className="text-xs tracking-[0.2em] uppercase text-[#F5F0E9]/80">{m.f.category}</span>
                <div className="mt-4 flex flex-wrap gap-3">
                  {Object.entries(m.cats).map(([id, c]) => (
                    <button type="button" key={id} data-testid={`membership-category-${id}`} onClick={() => setCat(id)} className={`px-6 py-3 text-sm transition-colors duration-500 ${cat === id ? "bg-[#C9A34A] text-[#211037]" : "border border-[#C9A34A]/40 text-[#F5F0E9] hover:border-[#C9A34A]"}`}>{c.name}</button>
                  ))}
                </div>
              </div>
              <MemFields f={m.f} form={form} set={set} errs={errs} />
              <button data-testid="membership-submit-btn" disabled={busy} className="btn-gold justify-self-start disabled:opacity-60">{busy ? m.f.sending : m.f.send}</button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
