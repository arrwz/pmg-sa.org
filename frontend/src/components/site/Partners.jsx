import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { PARTNERS, PARTNERS_URL } from "../../content";

export const Partners = () => {
  const { t, lang } = useLang();
  return (
    <section id="partners" data-testid="partners-section" className="relative overflow-hidden bg-[#F3EFE6] py-24 lg:py-36">
      <img src="/media/goldbars.jpg" alt="" className="pointer-events-none absolute inset-y-0 end-0 hidden h-full w-1/3 object-cover opacity-20 lg:block" />
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal><Overline>{t.partOver}</Overline></Reveal>
        <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl text-[#0A163B] lg:text-6xl">{t.partTitle}</h2></Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PARTNERS.map((p, i) => (
            <Reveal key={p.en} delay={i * 0.12}>
              <div data-testid={`partner-card-${i}`} className="group relative flex h-72 flex-col justify-between border border-[#C5A880]/50 bg-[#FAF9F5] p-8 transition-[transform,box-shadow] duration-700 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(10,22,59,0.35)]">
                <span className="absolute inset-3 border border-[#C5A880]/20 pointer-events-none transition-[inset] duration-700 group-hover:inset-5" />
                <span dir="ltr" className="font-display text-5xl tracking-[0.1em] text-[#C5A880]">{p.mono}</span>
                <div>
                  <h3 className="font-display text-2xl text-[#0A163B]">{p[lang]}</h3>
                  <p className="mt-2 text-sm text-[#5F6368]">{lang === "ar" ? p.en : p.ar}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}><a data-testid="partners-view-all" href={PARTNERS_URL} target="_blank" rel="noreferrer" className="link-line mt-12 inline-block text-sm tracking-[0.2em] uppercase text-[#0A163B]">{t.allPartners}</a></Reveal>
      </div>
    </section>
  );
};
