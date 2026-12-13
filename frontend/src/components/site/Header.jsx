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
    if (/^(https?:|mailto:)/.test(to)) window.open(to, to.startsWith("mailto:") ? "_self" : "_blank", "noopener");
    else if (to.startsWith("/")) navigate(to);
    else if (pathname !== "/") navigate("/", { state: { scrollTo: to } });
    else scrollToId(to);
  };
  const tone = "text-[#FFFFFF]";

  return (
    <header data-testid="site-header" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-700 border-b ${solid ? "bg-[#1C0D38]/95 backdrop-blur-xl border-[#E0A526]/30" : "bg-transparent border-transparent"} ${tone}`}>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between px-6 lg:px-12 min-[1800px]:max-w-[1800px]">
        <button data-testid="nav-logo" onClick={() => go("top")} className="order-1 flex h-20 items-center gap-3">
          <img src="/media/pmg-widelogow.png" alt={t.name} className="h-8 w-auto sm:h-11" />
        </button>
        <div data-testid="nav-bar-row" className="order-3 hidden basis-full border-t border-white/10 py-1.5 lg:block min-[1800px]:order-2 min-[1800px]:min-w-0 min-[1800px]:flex-1 min-[1800px]:basis-0 min-[1800px]:border-0 min-[1800px]:px-6"><NavBar go={go} /></div>
        <div className="order-2 flex h-20 items-center gap-4 min-[1800px]:order-3">
          <button data-testid="header-login-btn" onClick={() => { setOpen(false); navigate("/admin"); }} aria-label={t.mem.login} title={t.mem.login} className="transition-colors duration-500 hover:text-[#E0A526]"><UserRound className="h-5 w-5" /></button>
          <button data-testid="language-toggle-btn" onClick={toggle} className="border border-[#E0A526] px-4 py-1.5 text-xs tracking-[0.2em] transition-colors duration-500 hover:bg-[#E0A526] hover:border-[#E0A526] hover:text-[#1C0D38]">{t.switchTo}</button>
          <button data-testid="mobile-menu-btn" onClick={() => setOpen(true)} className="lg:hidden" aria-label="menu"><Menu className="h-6 w-6" /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && <MobileNav go={go} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </header>
  );
};
