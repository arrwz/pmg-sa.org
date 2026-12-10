import { createContext, useContext } from "react";

export const LangContext = createContext(null);
export const useLang = () => useContext(LangContext);

export const scrollToId = (id) => {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: id === "top" ? 0 : -70, duration: 1.6 });
  else if (target) target.scrollIntoView({ behavior: "smooth" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
};
