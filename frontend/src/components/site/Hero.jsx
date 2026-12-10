import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useLang, scrollToId } from "./lang";
import { EASE } from "./Reveal";

export const Hero = () => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.3]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 60, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 60, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="top" ref={ref} onMouseMove={onMove} data-testid="hero-section" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#1C0D38] text-[#FBF8FD]" style={{ perspective: 1200 }}>
      <motion.div style={{ scale, rotateX: rx, rotateY: ry }} className="absolute inset-0">
        <motion.video initial={{ opacity: 0, filter: "brightness(0.2)" }} animate={{ opacity: 1, filter: "brightness(1)" }} transition={{ duration: 2.4, ease: EASE }} src="/media/hero.mp4" poster="/media/hero-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-label="Diamond tiara" data-testid="hero-video" className="h-full w-full object-cover object-center" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C0D38] via-[#1C0D38]/40 to-[#1C0D38]/30" />
      <div className="absolute inset-0 spotlight pointer-events-none" />
      <div className="grain absolute inset-0 pointer-events-none" />

      <motion.div style={{ y: yText, opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-20 lg:px-12 lg:pb-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }} className="mb-6 text-xs tracking-[0.4em] uppercase text-[#F3CD6E]">{t.heroOver}</motion.p>
        <h1 key={lang} data-testid="hero-title" className="font-display text-[2.6rem] leading-[1.15] sm:text-6xl lg:text-[6.5rem] lg:leading-[1.05]">
          {t.heroLines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.3, delay: 0.6 + i * 0.18, ease: EASE }}>
                {i === 1 ? <em className="not-italic text-[#F3CD6E]">{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 1, ease: EASE }} className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p data-testid="hero-subtitle" className="max-w-xl text-base text-[#E9E1F5] leading-relaxed">{t.heroSub}</p>
          <div className="flex flex-wrap gap-4">
            <button data-testid="hero-cta-about" onClick={() => scrollToId("about")} className="btn-gold">{t.heroCta}</button>
            <button data-testid="hero-cta-explore" onClick={() => scrollToId("creations")} className="btn-ghost">{t.heroCta2}</button>
          </div>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-6 start-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-[#F3CD6E] md:flex rtl:translate-x-1/2">
        {t.scroll}<span className="scroll-line" />
      </motion.div>
    </section>
  );
};
