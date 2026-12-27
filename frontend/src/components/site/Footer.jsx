import { useLocation, useNavigate } from "react-router-dom";
import { useLang, scrollToId } from "./lang";
import { EXTERNAL } from "../../content";

export const Footer = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = (id) => (EXTERNAL[id] ? navigate(EXTERNAL[id]) : pathname !== "/" ? navigate("/", { state: { scrollTo: id } }) : scrollToId(id));
  return (
    <footer data-testid="site-footer" className="bg-[#211037] pt-24 pb-10 text-[#F5F0E9]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-12 border-b border-[#C9A34A]/25 pb-16 lg:flex-row lg:justify-between">
          <div className="max-w-md">
            <img src="/media/pmg-widelogow.png" alt={t.name} className="h-12 w-auto sm:h-14" />
            <p className="mt-6 text-[#F5F0E9]/80 leading-relaxed">{t.footTag}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-16 gap-y-4">
            {t.nav.map(([id, label]) => (
              <button key={id} data-testid={`footer-link-${id}`} onClick={() => go(id)} className="link-line justify-self-start text-sm tracking-[0.15em] uppercase text-[#F5F0E9]">{label}</button>
            ))}
          </nav>
        </div>
        <p className="mt-16 font-display text-[11vw] leading-none text-[#C9A34A]/90 lg:text-[7vw]">{t.short}</p>
        <div className="mt-10 flex flex-col justify-between gap-3 text-xs tracking-[0.15em] text-[#F5F0E9]/70 sm:flex-row">
          <span>© {new Date().getFullYear()} {t.name}</span>
          <span>{t.rights}</span>
          <button data-testid="footer-admin-login" onClick={() => navigate("/admin")} className="link-line text-[#C9A34A]">{t.mem.login}</button>
        </div>
      </div>
    </footer>
  );
};
