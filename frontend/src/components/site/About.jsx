import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { ABOUT_URL } from "../../content";

export const About = () => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="about" ref={ref} data-testid="about-section" className="bg-[#FAF9F5] py-24 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-5">
          <div className="arch relative aspect-[3/4] w-full overflow-hidden bg-[#F3EFE6]">
            <motion.img style={{ y, scale: 1.18 }} src="/media/necklace.jpg" alt="Emerald necklace" className="h-full w-full object-cover" />
          </div>
          <p className="mt-4 text-xs tracking-[0.25em] uppercase text-[#5F6368]">{lang === "ar" ? "عقد الزمرد والألماس" : "Emerald & diamond collar"}</p>
        </Reveal>
        <div className="lg:col-span-7 lg:pt-16">
          <Reveal><Overline>{t.aboutOver}</Overline></Reveal>
          <Reveal delay={0.1}><h2 className="mt-8 font-display text-4xl leading-[1.25] text-[#0A163B] lg:text-6xl">{t.aboutTitle}</h2></Reveal>
          <Reveal delay={0.2}><p data-testid="about-body" className="mt-8 max-w-2xl text-base leading-loose text-[#2B2D33] lg:text-lg">{t.aboutBody}</p></Reveal>
          <div className="mt-14 grid gap-px bg-[#C5A880]/30 sm:grid-cols-2">
            {t.pillars.map(([h, p], i) => (
              <Reveal key={h} delay={0.1 * i} className="group bg-[#FAF9F5] p-8 transition-colors duration-700 hover:bg-[#0A163B]">
                <span className="font-display text-sm text-[#8C6D45] group-hover:text-[#DFCBB5]">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl text-[#0A163B] group-hover:text-[#FAF9F5] transition-colors duration-700">{h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F6368] group-hover:text-[#D9D5CB] transition-colors duration-700">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <a data-testid="about-read-more" href={ABOUT_URL} target="_blank" rel="noreferrer" className="link-line mt-12 inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[#0A163B]">{t.aboutLink}<Arrow className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
