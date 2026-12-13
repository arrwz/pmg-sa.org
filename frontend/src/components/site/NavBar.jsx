import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";
import { NAV } from "./navData";

const Label = ({ item, stacked }) => (
  <span className={`flex whitespace-nowrap leading-tight ${stacked ? "flex-col items-start" : "gap-1.5"}`}>
    <span className="text-[14px]">{item.ar}</span>
    <span className={`font-sans ${stacked ? "mt-0.5 text-[11px] tracking-wide text-white/75" : "text-[13px]"}`}>{item.en}</span>
  </span>
);

const NavItem = ({ item, go, active }) => {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;
  const has = Boolean(item.items);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button data-testid={`nav-link-${item.id}`} onClick={() => { setOpen(false); go(item.to); }} aria-expanded={has ? open : undefined}
        className={`group relative flex h-20 items-center gap-2 text-white transition-colors duration-300 hover:text-[#F2C661] ${active ? "text-[#F2C661]" : ""}`}>
        <Icon className="hidden h-[18px] w-[18px] shrink-0 stroke-[1.6] min-[1560px]:block" />
        <Label item={item} stacked />
        {has && <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
        <span className={`absolute inset-x-0 -bottom-px h-[2px] origin-center bg-[#E0A526] transition-transform duration-500 ${active || open ? "scale-x-100" : "scale-x-0"}`} />
      </button>
      {has && (
        <motion.div initial={false} animate={open ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: 8, pointerEvents: "none" }} transition={{ duration: 0.25 }}
          data-testid={`nav-dropdown-${item.id}`} className="absolute start-0 top-full z-50 min-w-[250px] border border-[#E0A526]/30 bg-[#1C0D38]/95 p-2 shadow-2xl backdrop-blur-xl">
          {item.items.map((s) => (
            <button key={s.id} data-testid={`nav-sub-${s.id}`} onClick={() => { setOpen(false); go(s.to); }}
              className="block w-full px-4 py-2.5 text-start text-white transition-colors duration-300 hover:bg-white/10 hover:text-[#F2C661]">
              <Label item={s} />
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export const NavBar = ({ go }) => {
  const { pathname } = useLocation();
  return (
    <nav data-testid="main-nav" className="flex items-center justify-center gap-x-5 min-[1560px]:gap-x-7">
      {NAV.map((item) => <NavItem key={item.id} item={item} go={go} active={item.to === pathname} />)}
    </nav>
  );
};
