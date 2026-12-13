import { motion } from "framer-motion";

const SPARKS = [
  [46, 30, 0], [55, 42, 1.1], [43, 55, 2.3], [58, 62, 0.6], [50, 22, 1.8], [40, 40, 2.9], [61, 34, 3.4],
];

const ON = { opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" };
const OFF = { opacity: 0, scale: 1.22, filter: "blur(18px) brightness(1.9)" };

export const GemSlides = ({ slides, idx }) => (
  <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
    {slides.map((s, i) => (
      <motion.div key={s.src} initial={false} animate={i === idx ? ON : OFF} transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1] }} className="absolute inset-0">
        <img src={s.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-3xl" />
        <div className="gem-sway absolute inset-0">
          <video src={s.src} poster={s.poster} autoPlay muted loop playsInline preload="auto" aria-label={s.label} data-testid={`hero-video-${i}`} className="hero-gem gem-shine relative mx-auto h-full w-full object-cover md:w-auto md:max-w-none" />
        </div>
      </motion.div>
    ))}
    <div className="gem-sweep pointer-events-none absolute inset-0" />
    {SPARKS.map(([x, y, d], i) => (
      <span key={i} className="gem-spark pointer-events-none absolute" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
    ))}
    <motion.div key={idx} initial={{ opacity: 0.7, scale: 0.6 }} animate={{ opacity: 0, scale: 1.6 }} transition={{ duration: 1.8, ease: "easeOut" }}
      className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: "radial-gradient(circle at 50% 45%, rgba(255,246,220,0.85), rgba(224,165,38,0.25) 30%, transparent 60%)" }} />
  </div>
);
