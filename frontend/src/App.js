import { useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "./components/ui/sonner";
import { LangContext } from "./components/site/lang";
import { T } from "./content";
import { Header } from "./components/site/Header";
import { Hero } from "./components/site/Hero";
import { Marquee } from "./components/site/Marquee";
import { About } from "./components/site/About";
import { Creations } from "./components/site/Creations";
import { News } from "./components/site/News";
import { Partners } from "./components/site/Partners";
import { Contact } from "./components/site/Contact";
import { Footer } from "./components/site/Footer";

function App() {
  const [lang, setLang] = useState("ar");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.3, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);

  const value = useMemo(() => ({ lang, t: T[lang], toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")) }), [lang]);

  return (
    <LangContext.Provider value={value}>
      <div className={`site ${lang === "ar" ? "is-ar" : "is-en"}`}>
        <Header />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Creations />
          <News />
          <Partners />
          <Contact />
        </main>
        <Footer />
        <Toaster position="bottom-center" />
      </div>
    </LangContext.Provider>
  );
}

export default App;
