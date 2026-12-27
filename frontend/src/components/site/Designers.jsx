import { motion } from "framer-motion";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { DESIGNS } from "../../content";

const Card = ({ d, i, lang }) => (
  <motion.article
    data-testid={`designer-card-${i}`}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 1, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group"
  >
    <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[#C9A34A]/30 bg-[#211037] shadow-[0_10px_30px_-20px_rgba(33,16,55,0.35)]">
      <img src={d.img} alt={d[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
    </div>
    <div className="mt-5 flex items-start justify-between gap-4">
      <div>
        <h3 className="font-display text-xl text-[#211037] lg:text-2xl">{d[lang]}</h3>
        <p className="mt-1 text-sm text-[#35204F]/80">{d.mat[lang]}</p>
      </div>
      <span className="font-en text-sm text-[#C9A34A]">0{i + 1}</span>
    </div>
  </motion.article>
);

export const Designers = () => {
  const { t, lang } = useLang();
  return (
    <section id="designers" data-testid="designers-section" className="bg-[#F5F0E9] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><Overline>{t.desOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 max-w-3xl font-display text-4xl text-[#211037] lg:text-6xl">{t.desTitle}</h2></Reveal>
          </div>
          <Reveal delay={0.2}><p data-testid="designers-tagline" className="max-w-sm text-lg text-[#35204F]">{t.desSub}</p></Reveal>
        </div>
        <div data-testid="designers-grid" className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {DESIGNS.map((d, i) => <Card key={d.img} d={d} i={i} lang={lang} />)}
        </div>
      </div>
    </section>
  );
};
