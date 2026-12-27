import { useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "@/App.css";
import { Toaster } from "./components/ui/sonner";
import { LangContext, scrollToId } from "./components/site/lang";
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
import { Designers } from "./components/site/Designers";
import NewsDetail from "./components/site/NewsDetail";
import AdminLogin from "./components/admin/AdminLogin";
import AdminInbox from "./components/admin/AdminInbox";
import Membership from "./components/membership/Membership";
import MemberCard from "./components/membership/MemberCard";
import { PageCurtain } from "./components/pages/PageCurtain";
import { AboutPage, GovernancePage, VolunteerPage, JobsPage, MediaPage, ContactPage } from "./components/pages/InnerPages";
import MagazinePage from "./components/pages/Magazine";
import Verify from "./components/membership/Verify";

const Home = () => {
  const { state } = useLocation();
  useEffect(() => {
    const id = state?.scrollTo;
    if (!id) return undefined;
    const tm = setTimeout(() => scrollToId(id), 350);
    return () => clearTimeout(tm);
  }, [state]);
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <News />
      <Creations />
      <Designers />
      <Partners />
      <Contact />
    </main>
  );
};

const ScrollTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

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
        <BrowserRouter>
          <ScrollTop />
          <PageCurtain />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/governance" element={<GovernancePage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/magazine" element={<MagazinePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/card/:token" element={<MemberCard />} />
            <Route path="/verify/:token" element={<Verify />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminInbox />} />
          </Routes>
          <Footer />
        </BrowserRouter>
        <Toaster position="bottom-center" />
      </div>
    </LangContext.Provider>
  );
}

export default App;
