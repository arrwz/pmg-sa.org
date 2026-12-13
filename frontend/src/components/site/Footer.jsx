import { useLocation, useNavigate } from "react-router-dom";
import { useLang, scrollToId } from "./lang";
import { EXTERNAL } from "../../content";

export const Footer = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = (id) => (EXTERNAL[id] ? window.open(EXTERNAL[id], "_blank", "noopener") : id === "membership" ? navigate("/membership") : pathname !== "/" ? navigate("/", { state: { scrollTo: id } }) : scrollToId(id));
  return (
    <footer data-testid="site-footer" className="bg-[#1C0D38] pt-24 pb-10 text-[#FBF8FD]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-12 border-b border-[#E0A526]/25 pb-16 lg:flex-row lg:justify-between">
          <div className="max-w-md">
            <img src="/media/pmg-widelogow.png" alt={t.name} className="h-12 w-auto sm:h-14" />
            <p className="mt-6 text-[#D2C6E6] leading-relaxed">{t.footTag}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-16 gap-y-4">
            {t.nav.map(([id, label]) => (
              <button key={id} data-testid={`footer-link-${id}`} onClick={() => go(id)} className="link-line justify-self-start text-sm tracking-[0.15em] uppercase text-[#E9E1F5]">{label}</button>
            ))}
          </nav>
        </div>
        <p className="mt-16 font-display text-[11vw] leading-none text-[#E0A526]/90 lg:text-[7vw]">{t.short}</p>
        <div className="mt-10 flex flex-col justify-between gap-3 text-xs tracking-[0.15em] text-[#BBADD6] sm:flex-row">
          <span>© {new Date().getFullYear()} {t.name}</span>
          <span>{t.rights}</span>
          <button data-testid="footer-admin-login" onClick={() => navigate("/admin")} className="link-line text-[#F3CD6E]">{t.mem.login}</button>
        </div>
      </div>
    </footer>
  );
};
