import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { scrollToId } from "../site/lang";
import { EASE } from "../site/Reveal";

export const PageShell = ({ id, img, over, title, sub, children }) => {
  const { state } = useLocation();
  useEffect(() => {
    const target = state?.scrollTo;
    if (!target) return undefined;
    const tm = setTimeout(() => scrollToId(target), 900);
    return () => clearTimeout(tm);
  }, [state]);
  return (
    <main data-testid={`page-${id}`}>
      <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-[#211037] text-white">
        <img src={img} alt="" aria-hidden="true" className="page-hero-img absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211037] via-[#211037]/55 to-[#211037]/40" />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-40 lg:px-12 lg:pb-24">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: EASE }} className="text-sm tracking-[0.3em] text-[#C9A34A]">{over}</motion.p>
          <div className="overflow-hidden pb-3">
            <motion.h1 data-testid={`page-${id}-title`} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ delay: 0.8, duration: 1.1, ease: EASE }} className="mt-4 font-display text-4xl leading-[1.35] sm:text-5xl lg:text-6xl">{title}</motion.h1>
          </div>
          <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, duration: 1, ease: EASE }} className="mt-6 block h-px w-28 origin-[inherit] bg-[#C9A34A]" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{sub}</motion.p>
        </div>
      </section>
      {children}
    </main>
  );
};
