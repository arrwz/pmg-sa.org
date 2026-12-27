import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { METALS } from "../../content";

const Card = ({ m, i, lang }) => (
  <motion.article data-testid={`metal-${m.key}`} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group flex w-[84vw] shrink-0 snap-start flex-col overflow-hidden rounded-sm border border-[#C9A34A]/30 bg-[#35204F] sm:w-[440px]">
    <div className="relative aspect-[4/3] overflow-hidden">
      <img src={m.img} alt={m[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
      <span className="absolute start-5 top-5 font-en text-xs tracking-[0.3em] text-[#C9A34A]">0{i + 1}</span>
    </div>
    <div className="flex flex-1 flex-col p-7">
      <p className="font-en text-xs tracking-[0.35em] text-[#C9A34A]">{m.en.toUpperCase()}</p>
      <h3 className="mt-3 font-display text-3xl text-white">{m[lang]}</h3>
      <span className="mt-5 block h-px w-12 bg-[#C9A34A]" />
      <div className="mt-5 space-y-4">
        {m.t[lang].map((p, k) => <p key={k} className="text-[15px] leading-[1.9] text-[#F5F0E9]/85">{p}</p>)}
      </div>
    </div>
  </motion.article>
);

export const Creations = () => {
  const { t, lang } = useLang();
  const track = useRef(null);
  const slide = (dir) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * rtl * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  const Prev = lang === "ar" ? ArrowRight : ArrowLeft;
  const Next = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section id="creations" data-testid="creations-section" className="overflow-hidden bg-[#211037] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><Overline light>{t.creOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl lg:text-7xl">{t.creTitle}</h2></Reveal>
            <Reveal delay={0.2}><p className="mt-5 max-w-md text-[#F5F0E9]/80">{t.creSub}</p></Reveal>
          </div>
          <div className="flex gap-3">
            <button data-testid="metals-prev" aria-label="previous" onClick={() => slide(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A34A]/60 text-[#C9A34A] transition-colors duration-300 hover:bg-[#C9A34A] hover:text-[#211037]"><Prev className="h-5 w-5" /></button>
            <button data-testid="metals-next" aria-label="next" onClick={() => slide(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A34A]/60 text-[#C9A34A] transition-colors duration-300 hover:bg-[#C9A34A] hover:text-[#211037]"><Next className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
      <div ref={track} data-testid="metals-scroller" className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 lg:gap-8 lg:px-12">
        {METALS.map((m, i) => <Card key={m.key} m={m} i={i} lang={lang} />)}
      </div>
      <p className="mx-auto mt-8 max-w-[1440px] px-6 text-xs tracking-[0.3em] text-[#F5F0E9]/70 lg:px-12">{t.drag} ⟷</p>
    </section>
  );
};
