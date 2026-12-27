const LINE = "mt-3 w-full resize-none border-0 border-b bg-transparent pb-3 text-lg text-[#F5F0E9] outline-none transition-colors duration-500 focus:border-[#C9A34A]";

export const REQUIRED = ["name", "national_id", "birth_date", "gender", "nationality", "email", "phone", "city", "organization"];
export const EMPTY = { name: "", national_id: "", birth_date: "", gender: "", nationality: "", email: "", phone: "", city: "", organization: "", job_title: "", education: "", experience: "", activity: "", notes: "" };

export const validate = (form) => {
  const e = {};
  REQUIRED.forEach((k) => { if (!String(form[k]).trim()) e[k] = true; });
  if (form.national_id && !/^[12]\d{9}$/.test(form.national_id)) e.national_id = true;
  if (form.phone && !/^(05\d{8}|\+?9665\d{8})$/.test(form.phone.replace(/\s/g, ""))) e.phone = true;
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = true;
  if (form.birth_date) {
    const b = new Date(form.birth_date);
    const age = (Date.now() - b.getTime()) / 31557600000;
    if (!(age >= 18 && age < 110)) e.birth_date = true;
  }
  return e;
};

const Field = ({ id, f, form, set, errs, type = "text", area, full, dir, inputMode, max }) => {
  const Tag = area ? "textarea" : "input";
  const err = errs[id];
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-xs tracking-[0.15em] text-[#F5F0E9]/80">{f[id]}{REQUIRED.includes(id) && <span className="text-[#C9A34A]"> *</span>}</span>
      <Tag data-testid={`membership-input-${id}`} type={type} dir={dir} inputMode={inputMode} maxLength={max} rows={area ? 3 : undefined} value={form[id]} onChange={(e) => set(id, e.target.value)} className={`${LINE} ${err ? "border-[#F8A5A5]" : "border-[#C9A34A]/40"} [color-scheme:dark]`} />
      {err && <span data-testid={`membership-error-${id}`} className="mt-2 block text-xs text-[#F8A5A5]">{f.errs[id]}</span>}
    </label>
  );
};

const Section = ({ title, children }) => (
  <fieldset className="grid gap-8 sm:col-span-2 sm:grid-cols-2">
    <legend className="mb-6 flex w-full items-center gap-4 font-display text-xl text-[#C9A34A]">{title}<span className="h-px flex-1 bg-[#C9A34A]/25" /></legend>
    {children}
  </fieldset>
);

export const MemFields = ({ f, form, set, errs }) => {
  const p = { f, form, set, errs };
  return (
    <>
      <Section title={f.secPersonal}>
        <Field id="name" {...p} full />
        <Field id="national_id" {...p} dir="ltr" inputMode="numeric" max={10} />
        <Field id="birth_date" {...p} type="date" dir="ltr" />
        <div>
          <span className="text-xs tracking-[0.15em] text-[#F5F0E9]/80">{f.gender}<span className="text-[#C9A34A]"> *</span></span>
          <div className="mt-3 flex gap-3">
            {["male", "female"].map((g) => (
              <button type="button" key={g} data-testid={`membership-gender-${g}`} onClick={() => set("gender", g)} className={`flex-1 py-3 text-sm transition-colors duration-500 ${form.gender === g ? "bg-[#C9A34A] text-[#211037]" : "border border-[#C9A34A]/40 text-[#F5F0E9]"}`}>{f[g]}</button>
            ))}
          </div>
          {errs.gender && <span data-testid="membership-error-gender" className="mt-2 block text-xs text-[#F8A5A5]">{f.errs.gender}</span>}
        </div>
        <Field id="nationality" {...p} />
      </Section>
      <Section title={f.secContact}>
        <Field id="email" {...p} type="email" dir="ltr" />
        <Field id="phone" {...p} dir="ltr" inputMode="tel" max={13} />
        <Field id="city" {...p} />
      </Section>
      <Section title={f.secWork}>
        <Field id="organization" {...p} />
        <Field id="job_title" {...p} />
        <Field id="education" {...p} />
        <Field id="experience" {...p} inputMode="numeric" />
        <Field id="activity" {...p} full />
        <Field id="notes" {...p} area full />
      </Section>
      <p className="text-xs text-[#F5F0E9]/70 sm:col-span-2">{f.required}</p>
    </>
  );
};
