import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline, EASE } from "./Reveal";
import { NEWS } from "../../content";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

const Gallery = ({ imgs, title }) => {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {imgs.map((src, i) => (
          <Reveal key={src} delay={(i % 3) * 0.1} className="mb-4 break-inside-avoid">
            <button data-testid={`news-gallery-img-${i}`} onClick={() => setOpen(src)} className="group block w-full overflow-hidden">
              <img src={src} alt={title} className="w-full transition-transform duration-1000 group-hover:scale-105" />
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent data-testid="news-gallery-lightbox" className="max-w-5xl border-[#E0A526]/40 bg-[#1C0D38] p-0">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {open && <img src={open} alt={title} className="max-h-[85vh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
    </>
  );
};

const Nav = ({ idx, t, lang }) => {
  const prev = NEWS[idx - 1];
  const next = NEWS[idx + 1];
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;
  const Fwd = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <div className="grid gap-px bg-[#E0A526]/30 md:grid-cols-2">
      {[[prev, t.prev, Back, "prev"], [next, t.next, Fwd, "next"]].map(([n, label, Icon, k]) => (
        <div key={k} className="bg-[#FBF8FD]">
          {n && (
            <Link data-testid={`news-${k}-link`} to={`/news/${n.slug}`} className="group flex h-full flex-col gap-3 p-8 transition-colors duration-500 hover:bg-[#F1EAF9]">
              <span className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#94650A]">{k === "prev" && <Icon className="h-4 w-4" />}{label}{k === "next" && <Icon className="h-4 w-4" />}</span>
              <span className="font-display text-xl text-[#3D2178]">{n[lang]}</span>
            </Link>
          )}
        </div>
      ))}
    </div>
  );
};

export default function NewsDetail() {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const idx = NEWS.findIndex((n) => n.slug === slug);
  const n = NEWS[idx];
  if (!n) return <div data-testid="news-not-found" className="flex min-h-screen items-center justify-center bg-[#1C0D38] font-display text-3xl text-[#FBF8FD]">{t.notFound}</div>;
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <article data-testid="news-detail-page" className="bg-[#FBF8FD]">
      <header className="relative flex min-h-[85svh] items-end overflow-hidden bg-[#1C0D38] text-[#FBF8FD]">
        <motion.img key={n.slug} initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 0.55 }} transition={{ duration: 2, ease: EASE }} src={n.imgs[0]} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C0D38] via-[#1C0D38]/60 to-[#1C0D38]/40" />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-32 lg:px-12 lg:pb-24 lg:pt-44 min-[1800px]:pt-32">
          <Link data-testid="news-back-link" to="/" state={{ scrollTo: "news" }} className="link-line inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#F3CD6E]"><Back className="h-4 w-4" />{t.back}</Link>
          <p className="mt-10 text-sm tracking-[0.15em] text-[#E9E1F5]">{n.d[lang]}</p>
          <h1 key={`${n.slug}-${lang}`} data-testid="news-detail-title" className="mt-4 max-w-5xl overflow-hidden font-display text-3xl leading-[1.3] sm:text-5xl lg:text-6xl">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.3, ease: EASE }}>{n[lang]}</motion.span>
          </h1>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 lg:grid-cols-12 lg:px-12 lg:py-28">
        <aside className="lg:col-span-3"><Reveal><Overline>{t.newsOver}</Overline></Reveal></aside>
        <div data-testid="news-detail-body" className="space-y-6 lg:col-span-8">
          {n.body[lang].map((p, i) => (
            <Reveal key={p.slice(0, 30)} delay={i * 0.08}><p className={`leading-loose text-[#2E2442] ${i === 0 ? "font-display text-xl leading-loose text-[#3D2178] lg:text-2xl" : "text-lg"}`}>{p}</p></Reveal>
          ))}
          <a data-testid="news-source-link" href={n.url} target="_blank" rel="noreferrer" className="link-line inline-flex items-center gap-2 pt-6 text-xs tracking-[0.2em] uppercase text-[#94650A]">{t.source}<ExternalLink className="h-3.5 w-3.5" /></a>
        </div>
      </div>
      <section className="mx-auto max-w-[1440px] px-6 pb-24 lg:px-12">
        <Reveal><h2 className="mb-10 font-display text-3xl text-[#3D2178] lg:text-5xl">{t.gallery}</h2></Reveal>
        <Gallery imgs={n.imgs} title={n[lang]} />
      </section>
      <Nav idx={idx} t={t} lang={lang} />
    </article>
  );
}
