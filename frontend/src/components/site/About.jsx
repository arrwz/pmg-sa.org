import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { Link, useLocation } from "react-router-dom";
import { GROWTH_IMG } from "../../content";
import { MagazineLinks } from "../pages/Magazine";

export const About = () => {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="about" ref={ref} data-testid="about-section" className="bg-[#F5F0E9] py-24 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-5">
          <div className="arch relative aspect-[3/4] w-full overflow-hidden bg-[#211037]">
            <motion.img style={{ y, scale: 1.06 }} src={GROWTH_IMG} alt={lang === "ar" ? "نمو القطاع" : "Sector growth"} className="h-full w-full object-cover object-[35%_center]" />
          </div>
          <p className="mt-4 text-xs tracking-[0.25em] uppercase text-[#35204F]">{lang === "ar" ? "قطاع يتألق نموّاً" : "A sector on the rise"}</p>
        </Reveal>
        <div className="lg:col-span-7 lg:pt-16">
          <Reveal><Overline>{t.aboutOver}</Overline></Reveal>
          <Reveal delay={0.1}><h2 className="mt-8 font-display text-4xl leading-[1.25] text-[#35204F] lg:text-6xl">{t.aboutTitle}</h2></Reveal>
          <Reveal delay={0.2}><p data-testid="about-body" className="mt-8 max-w-2xl text-base leading-loose text-[#211037] lg:text-lg">{t.aboutBody}</p></Reveal>
          <div className="mt-14 grid gap-px bg-[#C9A34A]/30 sm:grid-cols-2">
            {t.pillars.map(([h, p], i) => (
              <Reveal key={h} delay={0.1 * i} className="group bg-[#F5F0E9] p-8 transition-colors duration-700 hover:bg-[#35204F]">
                <span className="font-display text-sm text-[#35204F] group-hover:text-[#C9A34A]">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl text-[#35204F] group-hover:text-[#F5F0E9] transition-colors duration-700">{h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#35204F] group-hover:text-[#F5F0E9] transition-colors duration-700">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center gap-8">
              {pathname !== "/about" && <Link data-testid="about-read-more" to="/about" className="link-line inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[#35204F]">{t.aboutLink}<Arrow className="h-4 w-4" /></Link>}
              <MagazineLinks />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
