import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

export const PageCurtain = () => {
  const { pathname } = useLocation();
  const [first, setFirst] = useState(true);
  useEffect(() => {
    const tm = setTimeout(() => setFirst(false), 50);
    return () => clearTimeout(tm);
  }, []);
  if (first) return null;
  return (
    <div key={pathname} data-testid="page-curtain" className="pointer-events-none fixed inset-0 z-[60]">
      <motion.div initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ delay: 0.55, duration: 0.9, ease: EASE }} style={{ originY: 0 }} className="absolute inset-0 bg-[#211037]" />
      <motion.div initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ delay: 0.7, duration: 0.9, ease: EASE }} style={{ originY: 0 }} className="absolute inset-x-0 bottom-0 h-1 bg-[#C9A34A]" />
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.85, 1, 1, 1.05] }} transition={{ duration: 0.9, times: [0, 0.3, 0.7, 1] }} className="absolute inset-0 flex flex-col items-center justify-center gap-5">
        <img src="/media/pmg-emblem.png" alt="" className="h-20 w-auto" />
        <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, ease: EASE }} className="block h-px w-40 bg-[#C9A34A]" />
      </motion.div>
    </div>
  );
};
