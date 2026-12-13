import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { NAV } from "./navData";

const Label = ({ item }) => (
  <span className="whitespace-nowrap">{item.ar} <span className="font-sans">{item.en}</span></span>
);

const NavItem = ({ item, go }) => {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;
  const has = Boolean(item.items);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button data-testid={`nav-link-${item.id}`} onClick={() => (has ? setOpen((o) => !o) : go(item.to))} aria-expanded={has ? open : undefined}
        className="group flex items-center gap-2 py-2 text-[14px] text-white transition-colors duration-300 hover:text-[#F2C661] min-[1800px]:text-[13px]">
        <Icon className="h-[18px] w-[18px] stroke-[1.6]" />
        <Label item={item} />
        {has && <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
      </button>
      {has && (
        <motion.div initial={false} animate={open ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: 8, pointerEvents: "none" }} transition={{ duration: 0.25 }}
          data-testid={`nav-dropdown-${item.id}`} className="absolute start-0 top-full z-50 min-w-[240px] border border-[#E0A526]/30 bg-[#1C0D38]/95 p-2 shadow-2xl backdrop-blur-xl">
          {item.items.map((s) => (
            <button key={s.id} data-testid={`nav-sub-${s.id}`} onClick={() => { setOpen(false); go(s.to); }}
              className="block w-full px-4 py-2.5 text-start text-[13px] text-white transition-colors duration-300 hover:bg-white/10 hover:text-[#F2C661]">
              <Label item={s} />
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export const NavBar = ({ go }) => (
  <nav data-testid="main-nav" className="hidden lg:flex flex-wrap items-center justify-center gap-x-8 gap-y-1 min-[1800px]:gap-x-5">
    {NAV.map((item) => <NavItem key={item.id} item={item} go={go} />)}
  </nav>
);
