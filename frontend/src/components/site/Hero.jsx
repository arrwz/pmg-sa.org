import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useLang, scrollToId } from "./lang";
import { EASE } from "./Reveal";
import { GemSlides } from "./GemSlides";

const SLIDES = [
  { src: "/media/v2/ha.mp4", poster: "/media/v2/hero_a.jpg", label: "Diamonds, gemstones and gold" },
  { src: "/media/v2/hb.mp4", poster: "/media/v2/hero_b.jpg", label: "Gemstones and gold bars" },
];

export const Hero = () => {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 10000);
    return () => clearInterval(id);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#211037] text-white">
      <motion.div style={{ scale }} className="absolute inset-0">
        <GemSlides slides={SLIDES} idx={idx} />
      </motion.div>
      <div className="absolute inset-0 bg-[#211037]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(33,16,55,0.55),transparent_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#211037] to-transparent" />

      <motion.div style={{ y: yText, opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-[1100px] flex-col items-center justify-center px-6 pt-20 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1.2 }} className="mb-7 flex items-center gap-4 text-xs tracking-[0.3em] text-[#C9A34A]">
          <span className="h-px w-10 bg-[#C9A34A]" />{t.heroOver}<span className="h-px w-10 bg-[#C9A34A]" />
        </motion.p>
        <h1 key={lang} data-testid="hero-title" className="font-display text-4xl leading-[1.35] sm:text-5xl lg:text-7xl lg:leading-[1.3]">
          {t.heroLines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.2, delay: 0.5 + i * 0.15, ease: EASE }}>
                {i === 1 ? <span className="text-[#C9A34A]">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease: EASE }} className="mt-8 flex flex-col items-center gap-9">
          <p data-testid="hero-subtitle" className="max-w-2xl text-base leading-[1.9] text-white/90 md:text-lg">{t.heroSub}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button data-testid="hero-cta-about" onClick={() => navigate("/about")} className="btn-gold">{t.heroCta}</button>
            <button data-testid="hero-cta-explore" onClick={() => scrollToId("creations")} className="btn-ghost">{t.heroCta2}</button>
          </div>
        </motion.div>
      </motion.div>
      <div className="absolute bottom-8 start-1/2 z-10 flex -translate-x-1/2 gap-2 rtl:translate-x-1/2">
        {SLIDES.map((s, i) => <button key={s.src} data-testid={`hero-dot-${i}`} aria-label={`slide ${i + 1}`} onClick={() => setIdx(i)} className={`h-[2px] transition-[width,background-color] duration-700 ${i === idx ? "w-10 bg-[#C9A34A]" : "w-5 bg-white/50"}`} />)}
      </div>
    </section>
  );
};
