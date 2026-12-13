import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useLang, scrollToId } from "./lang";
import { EASE } from "./Reveal";

const ASSET = "https://customer-assets-cm19k8pv.emergentagent.net/job_jewelry-storefront-1--7gi9dvel/artifacts";
const SLIDES = [
  { src: "/media/emerald.mp4", poster: `${ASSET}/41d56352763e9527_DA008B2C-ACD4-4254-8DA0-3B53A5C351E1_1_105_c.jpeg`, label: "Emerald" },
  { src: "/media/diamond.mp4", poster: `${ASSET}/e64d4b63d2dec9c7_B0E70640-4361-4D16-80C4-3314D4C29DF4_1_102_o.jpeg`, label: "Diamond" },
];

export const Hero = () => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 9000);
    return () => clearInterval(id);
  }, []);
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
        {SLIDES.map((s, i) => (
          <div key={s.src} className={`absolute inset-0 transition-[opacity,filter] duration-[2200ms] ease-in-out ${i === idx ? "opacity-100 blur-0" : "opacity-0 blur-md"}`}>
            <img src={s.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-3xl" />
            <video src={s.src} poster={s.poster} autoPlay muted loop playsInline preload="auto" aria-label={s.label} data-testid={`hero-video-${i}`} className={`hero-gem relative mx-auto h-full w-full object-cover md:w-auto md:max-w-none ${i === idx ? "kenburns" : ""}`} />
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-0 bg-[#1C0D38]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C0D38] via-transparent to-[#1C0D38]/50" />
      <div className="absolute inset-0 spotlight pointer-events-none" />
      <div className="grain absolute inset-0 pointer-events-none" />

      <motion.div style={{ y: yText, opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-[1100px] flex-col items-center justify-center px-6 pt-16 text-center">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} animate={{ opacity: 1, letterSpacing: "0.4em" }} transition={{ delay: 0.4, duration: 1.6 }} className="mb-8 text-xs uppercase text-[#F3CD6E]">{t.heroOver}</motion.p>
        <h1 key={lang} data-testid="hero-title" className="font-display text-4xl leading-[1.35] drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-7xl lg:leading-[1.25]">
          {t.heroLines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.3, delay: 0.6 + i * 0.18, ease: EASE }}>
                {i === 1 ? <em className="not-italic text-[#F3CD6E]">{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 1.2, ease: EASE }} className="mt-8 block h-px w-24 bg-[#E0A526]" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 1, ease: EASE }} className="mt-8 flex flex-col items-center gap-8">
          <p data-testid="hero-subtitle" className="max-w-xl text-base text-[#E9E1F5] leading-relaxed">{t.heroSub}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button data-testid="hero-cta-about" onClick={() => scrollToId("about")} className="btn-gold">{t.heroCta}</button>
            <button data-testid="hero-cta-explore" onClick={() => scrollToId("creations")} className="btn-ghost">{t.heroCta2}</button>
          </div>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-6 start-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-[#F3CD6E] md:flex rtl:translate-x-1/2">
        {t.scroll}<span className="scroll-line" />
      </motion.div>
      <div className="absolute bottom-8 end-6 z-10 flex gap-2 lg:end-12">
        {SLIDES.map((s, i) => <button key={s.src} data-testid={`hero-dot-${i}`} aria-label={`slide ${i + 1}`} onClick={() => setIdx(i)} className={`h-px transition-[width,background-color] duration-700 ${i === idx ? "w-10 bg-[#E0A526]" : "w-5 bg-white/50"}`} />)}
      </div>
    </section>
  );
};
