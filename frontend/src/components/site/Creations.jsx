import { motion } from "framer-motion";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { METALS } from "../../content";

const Row = ({ m, i, lang }) => (
  <article data-testid={`metal-${m.key}`} className="grid items-center gap-10 border-t border-[#C9A34A]/25 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative aspect-[4/5] overflow-hidden rounded-sm border border-[#C9A34A]/30 lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
      <img src={m.img} alt={m[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
    </motion.div>
    <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : ""}`}>
      <Reveal>
        <p className="font-en text-xs tracking-[0.35em] text-[#C9A34A]">0{i + 1} — {m.en.toUpperCase()}</p>
        <h3 className="mt-4 font-display text-3xl text-white lg:text-5xl">{m[lang]}</h3>
        <span className="mt-6 block h-px w-16 bg-[#C9A34A]" />
      </Reveal>
      <div className="mt-8 space-y-5">
        {m.t[lang].map((p, k) => (
          <Reveal key={k} delay={0.08 * k}><p className="max-w-2xl text-base leading-[1.95] text-[#F5F0E9]/85">{p}</p></Reveal>
        ))}
      </div>
    </div>
  </article>
);

export const Creations = () => {
  const { t, lang } = useLang();
  return (
    <section id="creations" data-testid="creations-section" className="bg-[#211037] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><Overline light>{t.creOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl lg:text-6xl">{t.creTitle}</h2></Reveal>
          </div>
          <Reveal delay={0.2}><p className="max-w-sm text-[#F5F0E9]/80">{t.creSub}</p></Reveal>
        </div>
        {METALS.map((m, i) => <Row key={m.key} m={m} i={i} lang={lang} />)}
      </div>
    </section>
  );
};
