import { motion } from "framer-motion";

const ON = { opacity: 1, scale: 1, filter: "blur(0px)" };
const OFF = { opacity: 0, scale: 1.08, filter: "blur(10px)" };

export const GemSlides = ({ slides, idx }) => (
  <div className="absolute inset-0">
    {slides.map((s, i) => (
      <motion.div key={s.src} initial={false} animate={i === idx ? ON : OFF} transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }} className="absolute inset-0">
        <video src={s.src} poster={s.poster} autoPlay muted loop playsInline preload="auto" aria-label={s.label} data-testid={`hero-video-${i}`} className="h-full w-full object-cover" />
      </motion.div>
    ))}
  </div>
);
