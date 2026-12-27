import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Menu, UserRound } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLang, scrollToId } from "./lang";
import { NavBar } from "./NavBar";
import { MobileNav } from "./MobileNav";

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

  const go = (to) => {
    setOpen(false);
    if (/^(https?:|mailto:)/.test(to)) { window.open(to, to.startsWith("mailto:") ? "_self" : "_blank", "noopener"); return; }
    const [path, hash] = (to === "top" ? "/" : to).split("#");
    if (path === pathname) scrollToId(hash || "top");
    else navigate(path, hash ? { state: { scrollTo: hash } } : undefined);
  };
  const tone = "text-[#FFFFFF]";

  return (
    <header data-testid="site-header" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-700 border-b bg-[#211037] ${solid ? "shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]" : ""} border-white/20 ${tone}`}>
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-6 lg:px-10">
        <button data-testid="nav-logo" onClick={() => go("top")} className="flex shrink-0 items-center gap-3">
          <img src="/media/pmg-widelogow.png" alt={t.name} className="h-8 w-auto sm:h-10" />
        </button>
        <div data-testid="nav-bar-row" className="hidden min-w-0 flex-1 min-[1360px]:block"><NavBar go={go} /></div>
        <div className="flex shrink-0 items-center gap-4">
          <button data-testid="header-login-btn" onClick={() => { setOpen(false); navigate("/admin"); }} aria-label={t.mem.login} title={t.mem.login} className="transition-colors duration-500 hover:text-[#C9A34A]"><UserRound className="h-5 w-5" /></button>
          <button data-testid="language-toggle-btn" onClick={toggle} className="border border-[#C9A34A] px-4 py-1.5 text-xs tracking-[0.2em] transition-colors duration-500 hover:bg-[#C9A34A] hover:border-[#C9A34A] hover:text-[#211037]">{t.switchTo}</button>
          <button data-testid="mobile-menu-btn" onClick={() => setOpen(true)} className="min-[1360px]:hidden" aria-label="menu"><Menu className="h-6 w-6" /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && <MobileNav go={go} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </header>
  );
};
