import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { PARTNERS, PARTNERS_URL } from "../../content";

export const Partners = () => {
  const { t, lang } = useLang();
  return (
    <section id="partners" data-testid="partners-section" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <Reveal><Overline>{t.partOver}</Overline></Reveal>
        <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl text-[#211037] lg:text-6xl">{t.partTitle}</h2></Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map((p, i) => (
            <Reveal key={p.en} delay={i * 0.1}>
              <div data-testid={`partner-card-${i}`} className="flex h-full flex-col rounded-sm border border-[#C9A34A]/40 bg-[#F5F0E9] p-6 shadow-[0_8px_24px_-18px_rgba(33,16,55,0.3)] transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C9A34A]">
                <div className="flex h-40 items-center justify-center rounded-sm bg-white p-6"><img data-testid={`partner-logo-${i}`} src={p.logo} alt={p[lang]} className="max-h-full max-w-full object-contain" /></div>
                <div className="mt-6 border-t border-[#C9A34A]/30 pt-5">
                  <h3 className="text-lg font-semibold text-[#211037]">{p[lang]}</h3>
                  <p className="mt-1 font-en text-sm text-[#35204F]/80">{lang === "ar" ? p.en : p.ar}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}><a data-testid="partners-view-all" href={PARTNERS_URL} target="_blank" rel="noreferrer" className="link-line mt-12 inline-block text-sm tracking-[0.2em] text-[#35204F]">{t.allPartners}</a></Reveal>
      </div>
    </section>
  );
};
