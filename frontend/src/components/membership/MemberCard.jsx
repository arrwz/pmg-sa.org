import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { toPng } from "html-to-image";
import { Download, Printer } from "lucide-react";
import { useLang } from "../site/lang";
import { EASE } from "../site/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Card = ({ c, m, cardRef }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <div style={{ perspective: 1200 }} onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0); }} className="w-full max-w-[560px]">
      <motion.div initial={{ opacity: 0, y: 40, rotateX: 20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.4, ease: EASE }} style={{ rotateX: rx, rotateY: ry }}>
        <div ref={cardRef} data-testid="member-card" className="member-card relative aspect-[1.586] w-full overflow-hidden rounded-2xl border border-[#E0A526]/70 p-6 text-[#FBF8FD] shadow-[0_40px_80px_-30px_rgba(224,165,38,0.45)] sm:p-8">
          <img src="/media/pmg-emblem.png" alt="" className="pointer-events-none absolute -bottom-10 -start-10 h-56 w-56 opacity-[0.12]" />
          <span className="card-shine pointer-events-none absolute inset-0" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <img src="/media/pmg-widelogow.png" alt="PMG" className="h-8 w-auto sm:h-10" />
              <span className="text-[10px] tracking-[0.3em] text-[#F3CD6E] sm:text-xs">{m.cardLabel}</span>
            </div>
            <div>
              <p data-testid="member-card-name" className="font-display text-2xl leading-tight sm:text-4xl">{c.name}</p>
              <p className="mt-1 text-xs text-[#D2C6E6] sm:text-sm">{m.cats[c.category]?.name}</p>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] text-[#BBADD6]">{m.cardNo}</p>
                <p data-testid="member-card-number" dir="ltr" className="mt-1 text-base font-bold tracking-[0.2em] text-[#F3CD6E] sm:text-xl">{c.member_no}</p>
              </div>
              <div className="text-end">
                <p className="text-[10px] text-[#BBADD6]">{m.cardSince}</p>
                <p dir="ltr" className="mt-1 text-sm sm:text-base">{c.member_since}</p>
              </div>
              <div className="flex flex-col items-center">
                <img data-testid="member-card-qr" src={`${API}/cards/${c.token}/qr.png`} alt="QR" className="h-14 w-14 rounded bg-white p-0.5 sm:h-20 sm:w-20" />
                <p className="mt-1 text-[8px] text-[#BBADD6] sm:text-[10px]">{m.scan}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function MemberCard() {
  const { token } = useParams();
  const { t } = useLang();
  const m = t.mem;
  const [c, setC] = useState(undefined);
  const cardRef = useRef(null);

  useEffect(() => {
    axios.get(`${API}/cards/${token}`).then(({ data }) => setC({ ...data, token })).catch(() => setC(null));
  }, [token]);

  const download = async () => {
    const url = await toPng(cardRef.current, { pixelRatio: 3, cacheBust: true });
    const a = document.createElement("a");
    a.href = url;
    a.download = `${c.member_no}.png`;
    a.click();
  };

  return (
    <section data-testid="member-card-page" className="flex min-h-screen flex-col items-center justify-center gap-10 bg-[#1C0D38] px-6 pb-20 pt-32">
      {c === null && <p data-testid="member-card-not-found" className="font-display text-3xl text-[#FBF8FD]">{m.cardNotFound}</p>}
      {c && (
        <>
          <p className="text-xs tracking-[0.3em] text-[#F3CD6E]">{m.cardWelcome}</p>
          <Card c={c} m={m} cardRef={cardRef} />
          <div className="flex flex-wrap justify-center gap-3 print:hidden">
            <button data-testid="member-card-download" onClick={download} className="btn-gold gap-2"><Download className="h-4 w-4" />{m.cardDownload}</button>
            <button data-testid="member-card-print" onClick={() => window.print()} className="btn-ghost gap-2"><Printer className="h-4 w-4" />{m.cardPrint}</button>
          </div>
        </>
      )}
    </section>
  );
}
