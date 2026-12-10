import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { DESIGNS } from "../../content";

const Card = ({ d, i, lang, designer }) => (
  <motion.article
    data-testid={`designer-card-${i}`}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 1, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    className={`group w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[25vw] ${i % 2 ? "lg:mt-24" : ""}`}
  >
    <div className="relative aspect-[3/4] overflow-hidden bg-[#2A1550]">
      <img src={d.img} alt={d[lang]} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      <span className="absolute inset-4 border border-[#F3CD6E]/0 transition-colors duration-700 group-hover:border-[#F3CD6E]/60" />
    </div>
    <div className="mt-5 flex items-start justify-between gap-4">
      <div>
        <h3 className="font-display text-2xl text-[#FBF8FD]">{d[lang]}</h3>
        <p className="mt-1 text-sm text-[#D2C6E6]">{d.mat[lang]}</p>
      </div>
      <span className="font-display text-sm text-[#F3CD6E]">0{i + 1}</span>
    </div>
    <p className="mt-3 text-xs tracking-[0.2em] uppercase text-[#E0A526]">{designer}</p>
  </motion.article>
);

export const Designers = () => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  return (
    <section id="designers" ref={ref} data-testid="designers-section" className="overflow-hidden bg-[#1C0D38] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><Overline light>{t.desOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 max-w-3xl font-display text-4xl text-[#FBF8FD] lg:text-7xl">{t.desTitle}</h2></Reveal>
          </div>
          <Reveal delay={0.2}><p className="max-w-sm text-[#D2C6E6]">{t.desSub}</p></Reveal>
        </div>
        <motion.p style={{ x }} aria-hidden className="pointer-events-none mt-10 whitespace-nowrap font-display text-[16vw] leading-none text-[#E0A526]/10 lg:text-[9vw]">{t.desOver}</motion.p>
      </div>
      <div data-testid="designers-scroller" className="no-scrollbar -mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 lg:-mt-16 lg:gap-10 lg:px-12">
        {DESIGNS.map((d, i) => <Card key={d.img} d={d} i={i} lang={lang} designer={t.designer} />)}
      </div>
      <p className="mx-auto mt-8 max-w-[1440px] px-6 text-xs tracking-[0.3em] uppercase text-[#BBADD6] lg:px-12">{t.drag} ⟷</p>
    </section>
  );
};
