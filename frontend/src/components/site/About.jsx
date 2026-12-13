import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "./lang";
import { Reveal, Overline } from "./Reveal";
import { Link, useLocation } from "react-router-dom";

export const About = () => {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="about" ref={ref} data-testid="about-section" className="bg-[#FBF8FD] py-24 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-5">
          <div className="arch relative aspect-[3/4] w-full overflow-hidden bg-[#F1EAF9]">
            <motion.img style={{ y, scale: 1.06 }} src="https://customer-assets-cm19k8pv.emergentagent.net/job_jewelry-storefront-1--7gi9dvel/artifacts/be6264e64efac17b_Gemini_Generated_Image_jbysv4jbysv4jbys.jpeg" alt="Diamond growth" className="h-full w-full object-cover object-[35%_center]" />
          </div>
          <p className="mt-4 text-xs tracking-[0.25em] uppercase text-[#5E5472]">{lang === "ar" ? "قطاع يتألق نموّاً" : "A sector on the rise"}</p>
        </Reveal>
        <div className="lg:col-span-7 lg:pt-16">
          <Reveal><Overline>{t.aboutOver}</Overline></Reveal>
          <Reveal delay={0.1}><h2 className="mt-8 font-display text-4xl leading-[1.25] text-[#3D2178] lg:text-6xl">{t.aboutTitle}</h2></Reveal>
          <Reveal delay={0.2}><p data-testid="about-body" className="mt-8 max-w-2xl text-base leading-loose text-[#2E2442] lg:text-lg">{t.aboutBody}</p></Reveal>
          <div className="mt-14 grid gap-px bg-[#E0A526]/30 sm:grid-cols-2">
            {t.pillars.map(([h, p], i) => (
              <Reveal key={h} delay={0.1 * i} className="group bg-[#FBF8FD] p-8 transition-colors duration-700 hover:bg-[#3D2178]">
                <span className="font-display text-sm text-[#94650A] group-hover:text-[#F3CD6E]">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl text-[#3D2178] group-hover:text-[#FBF8FD] transition-colors duration-700">{h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5472] group-hover:text-[#DDD3EE] transition-colors duration-700">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            {pathname !== "/about" && <Link data-testid="about-read-more" to="/about" className="link-line mt-12 inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[#3D2178]">{t.aboutLink}<Arrow className="h-4 w-4" /></Link>}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
