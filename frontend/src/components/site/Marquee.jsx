import { useLang } from "./lang";

export const Marquee = () => {
  const { t } = useLang();
  const words = [...t.marquee, ...t.marquee];
  return (
    <section data-testid="editorial-marquee" dir="ltr" className="overflow-hidden border-y border-[#C9A34A]/30 bg-[#F5F0E9] py-8">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {words.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-display text-4xl lg:text-6xl text-[#35204F]/80 px-8">
                {w}<span className="ms-16 text-[#C9A34A] text-2xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
