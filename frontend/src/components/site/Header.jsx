import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, UserRound } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLang, scrollToId } from "./lang";
import { EXTERNAL } from "../../content";

export const Header = () => {
  const { t, toggle } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    if (EXTERNAL[id]) window.open(EXTERNAL[id], "_blank", "noopener");
    else if (id === "membership") navigate("/membership");
    else if (pathname !== "/") navigate("/", { state: { scrollTo: id } });
    else scrollToId(id);
  };
  const tone = "text-[#FFFFFF]";

  return (
    <header data-testid="site-header" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-700 border-b ${solid ? "bg-[#1C0D38]/95 backdrop-blur-xl border-[#E0A526]/30" : "bg-transparent border-transparent"} ${tone}`}>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <button data-testid="nav-logo" onClick={() => go("top")} className="flex items-center gap-3">
          <img src="/media/pmg-widelogow.png" alt={t.name} className="h-8 w-auto sm:h-11" />
        </button>
        <nav className="hidden xl:flex items-center gap-6">
          {t.nav.map(([id, label]) => (
            <button key={id} data-testid={`nav-link-${id}`} onClick={() => go(id)} className="link-line text-[13px] tracking-[0.04em] text-white">{label}</button>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button data-testid="header-login-btn" onClick={() => { setOpen(false); navigate("/admin"); }} aria-label={t.mem.login} title={t.mem.login} className="transition-colors duration-500 hover:text-[#E0A526]"><UserRound className="h-5 w-5" /></button>
          <button data-testid="language-toggle-btn" onClick={toggle} className="border border-[#E0A526] px-4 py-1.5 text-xs tracking-[0.2em] transition-colors duration-500 hover:bg-[#E0A526] hover:border-[#E0A526] hover:text-[#1C0D38]">{t.switchTo}</button>
          <button data-testid="mobile-menu-btn" onClick={() => setOpen(true)} className="xl:hidden" aria-label="menu"><Menu className="h-6 w-6" /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div data-testid="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[#1C0D38] text-[#FBF8FD] flex flex-col p-8">
            <button data-testid="mobile-menu-close" onClick={() => setOpen(false)} className="self-end"><X className="h-7 w-7" /></button>
            <div className="mt-16 flex flex-col gap-7">
              {t.nav.map(([id, label], i) => (
                <motion.button key={id} data-testid={`mobile-nav-${id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }} onClick={() => go(id)} className="font-display text-4xl text-start">{label}</motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
