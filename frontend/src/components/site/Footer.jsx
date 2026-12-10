import { useLang, scrollToId } from "./lang";
import { LogoMark } from "./Logo";

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer data-testid="site-footer" className="bg-[#050C24] pt-24 pb-10 text-[#FAF9F5]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-12 border-b border-[#C5A880]/25 pb-16 lg:flex-row lg:justify-between">
          <div className="max-w-md">
            <LogoMark className="h-14 w-14 text-[#C5A880]" />
            <p className="mt-6 text-[#C9C5BB] leading-relaxed">{t.footTag}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-16 gap-y-4">
            {t.nav.map(([id, label]) => (
              <button key={id} data-testid={`footer-link-${id}`} onClick={() => scrollToId(id)} className="link-line justify-self-start text-sm tracking-[0.15em] uppercase text-[#E8E4DA]">{label}</button>
            ))}
          </nav>
        </div>
        <p className="mt-16 font-display text-[11vw] leading-none text-[#C5A880]/90 lg:text-[7vw]">{t.short}</p>
        <div className="mt-10 flex flex-col justify-between gap-3 text-xs tracking-[0.15em] text-[#A9A59B] sm:flex-row">
          <span>© {new Date().getFullYear()} {t.name}</span>
          <span>{t.rights}</span>
        </div>
      </div>
    </footer>
  );
};
