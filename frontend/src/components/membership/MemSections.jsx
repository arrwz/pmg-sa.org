import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Reveal, Overline, EASE } from "../site/Reveal";

export const MemHero = ({ m }) => (
  <header data-testid="membership-hero" className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#211037] text-[#F5F0E9]">
    <motion.img initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1.05, opacity: 0.75 }} transition={{ duration: 2.4, ease: EASE }} src="/media/v2/membership.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#211037] via-[#211037]/50 to-[#211037]/30" />
    <div className="grain absolute inset-0 pointer-events-none" />
    <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 pt-32 lg:px-12 lg:pb-28">
      <Overline light>{m.over}</Overline>
      <h1 data-testid="membership-title" className="mt-8 font-display text-4xl leading-[1.3] sm:text-5xl lg:text-6xl">
        {m.title.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-2">
            <motion.span className={`block ${i ? "text-[#C9A34A]" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.4 + i * 0.18, ease: EASE }}>{line}</motion.span>
          </span>
        ))}
      </h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1 }} className="mt-8 max-w-xl text-lg leading-relaxed text-[#F5F0E9]">{m.sub}</motion.p>
    </div>
  </header>
);

const Card = ({ id, c, i, m, onApply }) => {
  const dark = i === 0;
  return (
    <Reveal delay={i * 0.15}>
      <article data-testid={`membership-card-${id}`} className={`group relative flex h-full flex-col overflow-hidden p-10 transition-transform duration-700 hover:-translate-y-2 lg:p-14 ${dark ? "bg-[#35204F] text-[#F5F0E9]" : "border border-[#C9A34A]/50 bg-[#F5F0E9] text-[#35204F]"}`}>
        <img src="/media/pmg-emblem.png" alt="" className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 opacity-10 transition-transform duration-[1500ms] group-hover:rotate-12" />
        <span className={`font-display text-sm ${dark ? "text-[#C9A34A]" : "text-[#35204F]"}`}>0{i + 1}</span>
        <h3 className="mt-6 font-display text-4xl lg:text-5xl">{c.name}</h3>
        <p className={`mt-5 leading-relaxed ${dark ? "text-[#F5F0E9]" : "text-[#35204F]"}`}>{c.desc}</p>
        <p className={`mt-10 text-xs tracking-[0.25em] uppercase ${dark ? "text-[#C9A34A]" : "text-[#35204F]"}`}>{m.perksLabel}</p>
        <ul className="mt-4 space-y-3">
          {c.perks.map((p) => (
            <li key={p} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#C9A34A]" /><span className={dark ? "text-[#F5F0E9]" : "text-[#211037]"}>{p}</span></li>
          ))}
        </ul>
        <p className={`mt-8 text-xs tracking-[0.25em] uppercase ${dark ? "text-[#C9A34A]" : "text-[#35204F]"}`}>{m.termsLabel}</p>
        <ul className={`mt-4 space-y-2 border-s pe-0 ps-4 text-sm ${dark ? "border-[#C9A34A]/40 text-[#F5F0E9]" : "border-[#C9A34A]/50 text-[#35204F]"}`}>
          {c.terms.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <div className="flex-1" />
        <button data-testid={`membership-apply-${id}`} onClick={() => onApply(id)} className={`mt-12 self-start ${dark ? "btn-gold" : "inline-flex items-center bg-[#35204F] px-9 py-4 text-[0.8rem] tracking-[0.2em] text-white transition-colors duration-500 hover:bg-[#211037]"}`}>{m.apply}</button>
      </article>
    </Reveal>
  );
};

export const MemCategories = ({ m, onApply }) => (
  <section data-testid="membership-categories" className="bg-[#F5F0E9] py-24 lg:py-36">
    <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
      <Reveal><Overline>{m.catsOver}</Overline></Reveal>
      <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl text-[#35204F] lg:text-6xl">{m.catsTitle}</h2></Reveal>
      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {Object.entries(m.cats).map(([id, c], i) => <Card key={id} id={id} c={c} i={i} m={m} onApply={onApply} />)}
      </div>
      <p data-testid="membership-note" className="mt-8 text-sm text-[#35204F]">{m.note}</p>
    </div>
  </section>
);
