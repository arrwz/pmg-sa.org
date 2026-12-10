import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

const ITEMS = [
  { src: "/media/gems.jpg", cls: "lg:col-span-2 lg:row-span-2" },
  { src: "/media/earrings.jpg", cls: "lg:row-span-2" },
  { src: "/media/ring.jpg", cls: "" },
  { src: "/media/bracelet.jpg", cls: "lg:row-span-2" },
  { src: "/media/goldbars.jpg", cls: "" },
  { src: "/media/artisan.jpg", cls: "lg:col-span-2" },
];

const Tile = ({ item, label, idx, onOpen }) => (
  <motion.button
    data-testid={`creation-tile-${idx}`}
    onClick={onOpen}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 1, delay: (idx % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    className={`group relative h-[380px] overflow-hidden bg-[#050C24] text-start lg:h-auto ${item.cls}`}
  >
    <img src={item.src} alt={label} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#050C24]/85 via-transparent to-transparent" />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#FAF9F5]">
      <div>
        <span className="font-display text-xs text-[#DFCBB5]">0{idx + 1}</span>
        <h3 className="mt-1 font-display text-2xl">{label}</h3>
      </div>
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFCBB5]/60 transition-transform duration-700 group-hover:rotate-90 group-hover:bg-[#C5A880] group-hover:text-[#050C24]"><Plus className="h-4 w-4" /></span>
    </div>
  </motion.button>
);

export const Creations = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(null);
  return (
    <section id="creations" data-testid="creations-section" className="bg-[#050C24] py-24 text-[#FAF9F5] lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><Overline light>{t.creOver}</Overline></Reveal>
            <Reveal delay={0.1}><h2 className="mt-6 font-display text-4xl lg:text-7xl">{t.creTitle}</h2></Reveal>
          </div>
          <Reveal delay={0.2}><p className="max-w-sm text-[#C9C5BB]">{t.creSub}</p></Reveal>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[300px_300px_300px]">
          {ITEMS.map((it, i) => <Tile key={it.src} item={it} idx={i} label={t.cre[i]} onOpen={() => setOpen(i)} />)}
        </div>
      </div>
      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent data-testid="creation-lightbox" className="max-w-4xl border-[#C5A880]/40 bg-[#050C24] p-0 text-[#FAF9F5]">
          {open !== null && (
            <>
              <img src={ITEMS[open].src} alt={t.cre[open]} className="max-h-[75vh] w-full object-contain" />
              <DialogTitle className="p-6 font-display text-2xl font-normal">{t.cre[open]}</DialogTitle>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
