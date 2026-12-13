import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldX } from "lucide-react";
import { useLang } from "../site/lang";
import { EASE } from "../site/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Verify() {
  const { token } = useParams();
  const { t, lang } = useLang();
  const m = t.mem;
  const [v, setV] = useState(undefined);

  useEffect(() => {
    axios.get(`${API}/verify/${token}`).then(({ data }) => setV(data)).catch(() => setV(null));
  }, [token]);

  const ok = v?.valid;
  const Icon = ok ? ShieldCheck : ShieldX;
  return (
    <section data-testid="verify-page" className="flex min-h-screen items-center justify-center bg-[#1C0D38] px-6 pb-20 pt-32">
      {v !== undefined && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }} className="w-full max-w-lg border border-[#E0A526]/50 bg-[#FBF8FD] p-10 text-center">
          <img src="/media/pmg-widelogo.png" alt={t.name} className="mx-auto h-10 w-auto" />
          <p className="mt-8 text-xs tracking-[0.3em] text-[#94650A]">{m.verTitle}</p>
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, type: "spring" }} className={`mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full ${ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-[#B42318]"}`}>
            <Icon className="h-10 w-10" />
          </motion.div>
          <h1 data-testid="verify-status" className={`mt-6 font-display text-3xl ${ok ? "text-emerald-700" : "text-[#B42318]"}`}>{ok ? m.valid : m.invalid}</h1>
          {v && (
            <dl className="mt-8 space-y-3 border-t border-[#3D2178]/10 pt-6 text-sm">
              {[[m.f.name, v.name], [m.cardNo, v.member_no], [m.f.category, m.cats[v.category]?.name], [m.cardSince, v.member_since]].map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4"><dt className="text-[#5E5472]">{k}</dt><dd data-testid={`verify-${k}`} className="font-bold text-[#3D2178]">{val || "—"}</dd></div>
              ))}
            </dl>
          )}
          {v && <p className="mt-8 text-xs text-[#5E5472]">{m.verNote} {new Date(v.checked_at).toLocaleString(lang === "ar" ? "ar-SA" : "en-GB")}</p>}
        </motion.div>
      )}
    </section>
  );
}
