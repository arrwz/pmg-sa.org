import { Download, ExternalLink, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../site/lang";

export const MAGAZINE_URL = "/magazine/pmg-magazine.html";

const TXT = {
  ar: { over: "مجلة الجمعية", title: "مجلة جمعية المعادن الثمينة والأحجار الكريمة", dl: "تحميل المجلة", open: "فتح في صفحة كاملة" },
  en: { over: "Association Magazine", title: "Precious Metals & Gemstones Association Magazine", dl: "Download magazine", open: "Open full page" },
};

export const MagazineLinks = ({ dark }) => {
  const { lang } = useLang();
  const x = TXT[lang];
  const cls = dark ? "border-[#C9A34A]/60 text-white hover:bg-[#C9A34A] hover:text-[#211037]" : "border-[#35204F]/40 text-[#35204F] hover:bg-[#35204F] hover:text-white";
  return (
    <div className="flex flex-wrap gap-3">
      <Link data-testid="magazine-open-btn" to="/magazine" className={`inline-flex items-center gap-2 rounded-sm border px-5 py-3 text-sm transition-colors duration-300 ${cls}`}><BookOpen className="h-4 w-4" />{x.over}</Link>
      <a data-testid="magazine-download-btn" href={MAGAZINE_URL} download="pmg-magazine.html" className="inline-flex items-center gap-2 rounded-sm border border-[#C9A34A] bg-[#C9A34A] px-5 py-3 text-sm text-[#211037] transition-colors duration-300 hover:bg-transparent hover:text-[#C9A34A]"><Download className="h-4 w-4" />{x.dl}</a>
    </div>
  );
};

export default function MagazinePage() {
  const { lang } = useLang();
  const x = TXT[lang];
  return (
    <main data-testid="page-magazine" className="bg-[#211037] pt-20 text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-6 py-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#C9A34A]">{x.over}</p>
          <h1 data-testid="page-magazine-title" className="mt-3 font-display text-3xl lg:text-5xl">{x.title}</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <a data-testid="magazine-page-download" href={MAGAZINE_URL} download="pmg-magazine.html" className="btn-gold gap-2"><Download className="h-4 w-4" />{x.dl}</a>
          <a data-testid="magazine-page-open" href={MAGAZINE_URL} target="_blank" rel="noreferrer" className="btn-ghost gap-2"><ExternalLink className="h-4 w-4" />{x.open}</a>
        </div>
      </div>
      <iframe data-testid="magazine-frame" title={x.title} src={MAGAZINE_URL} className="block h-[calc(100svh-80px)] w-full border-0 border-t border-[#C9A34A]/30 bg-white" />
    </main>
  );
}
