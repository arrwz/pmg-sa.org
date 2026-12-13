import { Link, useLocation } from "react-router-dom";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { NEWS, NEWS_URL } from "../../content";

const Row = ({ n, i, lang, Arrow }) => (
  <Reveal delay={(i % 4) * 0.06}>
    <Link data-testid={`news-card-${i}`} to={`/news/${n.slug}`} className="group grid grid-cols-[auto_1fr] items-center gap-5 border-b border-[#3D2178]/15 py-7 transition-colors duration-500 hover:bg-[#F1EAF9] md:grid-cols-[60px_120px_1fr_auto] md:gap-8 md:px-4">
      <span className="hidden font-display text-sm text-[#94650A] md:block">{String(i + 1).padStart(2, "0")}</span>
      <div className="h-24 w-20 overflow-hidden md:h-28 md:w-[120px]">
        <img src={n.imgs[0]} alt="" className="h-full w-full object-cover grayscale transition-[filter,transform] duration-1000 group-hover:scale-110 group-hover:grayscale-0" />
      </div>
      <div className="min-w-0">
        <p className="text-xs tracking-[0.15em] text-[#5E5472]">{n.d[lang]}</p>
        <h3 className="mt-2 font-display text-lg leading-snug text-[#3D2178] md:text-2xl">{n[lang]}</h3>
      </div>
      <Arrow className="hidden h-6 w-6 text-[#94650A] transition-transform duration-500 group-hover:-translate-y-1 md:block" />
    </Link>
  </Reveal>
);

export const News = () => {
  const { t, lang } = useLang();
  const onMedia = useLocation().pathname === "/media";
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  return (
    <section id="news" data-testid="news-section" className="bg-[#FBF8FD] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal><Overline>{t.newsOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl text-[#3D2178] lg:text-6xl">{t.newsTitle}</h2></Reveal>
          </div>
          <Reveal delay={0.2}>{onMedia ? <a data-testid="news-view-all" href={NEWS_URL} target="_blank" rel="noreferrer" className="link-line text-sm tracking-[0.2em] uppercase text-[#3D2178]">{t.allNews}</a> : <Link data-testid="news-view-all" to="/media" className="link-line text-sm tracking-[0.2em] uppercase text-[#3D2178]">{t.allNews}</Link>}</Reveal>
        </div>
        <div className="border-t border-[#3D2178]/15">
          {NEWS.map((n, i) => <Row key={n.en} n={n} i={i} lang={lang} Arrow={Arrow} />)}
        </div>
      </div>
    </section>
  );
};
