import { Home, Lightbulb, AlignJustify, UsersRound, Handshake, SquarePen, Mic, Phone } from "lucide-react";

const OFFICIAL = "https://www.pmg-sa.org/";

export const NAV = [
  { id: "top", ar: "الرئيسية", en: "Home", icon: Home, to: "top" },
  {
    id: "about", ar: "عن الجمعية", en: "About Us", icon: Lightbulb,
    items: [
      { id: "who", ar: "من نحن", en: "Who We Are", to: "about" },
      { id: "creations", ar: "المقتنيات", en: "Creations", to: "creations" },
      { id: "designers", ar: "المصممون والحرفيون", en: "Designers & Artisans", to: "designers" },
      { id: "partners", ar: "شركاء النجاح", en: "Success Partners", to: "partners" },
    ],
  },
  {
    id: "governance", ar: "الحوكمة", en: "Governance", icon: AlignJustify,
    items: [
      { id: "board", ar: "مجلس الإدارة", en: "Board of Directors", to: OFFICIAL },
      { id: "policies", ar: "اللوائح والسياسات", en: "Regulations & Policies", to: OFFICIAL },
      { id: "reports", ar: "التقارير", en: "Reports", to: OFFICIAL },
    ],
  },
  { id: "membership", ar: "العضويات", en: "Memberships", icon: UsersRound, to: "/membership" },
  {
    id: "volunteer", ar: "التطوع", en: "Volunteering", icon: Handshake,
    items: [
      { id: "opportunities", ar: "فرص التطوع", en: "Opportunities", to: OFFICIAL },
      { id: "register", ar: "سجّل متطوعاً", en: "Register as Volunteer", to: OFFICIAL },
    ],
  },
  { id: "jobs", ar: "التوظيف", en: "Employment", icon: SquarePen, to: OFFICIAL },
  {
    id: "media", ar: "المركز الإعلامي", en: "Media Center", icon: Mic,
    items: [
      { id: "news", ar: "آخر الأخبار", en: "Latest News", to: "news" },
      { id: "allnews", ar: "كافة الأخبار", en: "All News", to: "https://www.pmg-sa.org/news/" },
    ],
  },
  {
    id: "contact", ar: "اتصل بنا", en: "Contact Us", icon: Phone,
    items: [
      { id: "message", ar: "راسلنا", en: "Send a Message", to: "contact" },
      { id: "email", ar: "البريد الإلكتروني", en: "Email", to: "mailto:info@pmg-sa.org" },
    ],
  },
];
