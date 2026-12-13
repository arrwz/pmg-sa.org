import { motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV } from "./navData";

export const MobileNav = ({ go, onClose }) => (
  <motion.div data-testid="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#1C0D38] p-8 text-white">
    <button data-testid="mobile-menu-close" onClick={onClose} className="self-end"><X className="h-7 w-7" /></button>
    <div className="mt-8 flex flex-col gap-5 pb-10">
      {NAV.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.div key={item.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
            <button data-testid={`mobile-nav-${item.id}`} onClick={() => item.to && go(item.to)} className="flex items-center gap-3 text-xl">
              <Icon className="h-5 w-5 text-[#E0A526]" />{item.ar} <span className="text-base text-white/70">{item.en}</span>
            </button>
            {item.items && (
              <div className="ms-8 mt-2 flex flex-col gap-2 border-s border-[#E0A526]/30 ps-4">
                {item.items.map((s) => (
                  <button key={s.id} data-testid={`mobile-nav-sub-${s.id}`} onClick={() => go(s.to)} className="text-start text-sm text-white/85">{s.ar} · {s.en}</button>
                ))}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  </motion.div>
);
