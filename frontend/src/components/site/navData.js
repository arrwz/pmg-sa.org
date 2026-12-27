import { Home, Lightbulb, AlignJustify, UsersRound, Handshake, SquarePen, Mic, Phone } from "lucide-react";

export const NAV = [
  { id: "top", ar: "الرئيسية", en: "Home", icon: Home, to: "/" },
  {
    id: "about", ar: "عن الجمعية", en: "About Us", icon: Lightbulb, to: "/about",
    items: [
      { id: "who", ar: "من نحن", en: "Who We Are", to: "/about#about" },
      { id: "creations", ar: "المقتنيات", en: "Creations", to: "/about#creations" },
      { id: "designers", ar: "المصممون والحرفيون", en: "Designers & Artisans", to: "/about#designers" },
      { id: "partners", ar: "شركاء النجاح", en: "Success Partners", to: "/about#partners" },
      { id: "magazine", ar: "مجلة الجمعية", en: "Magazine", to: "/magazine" },
    ],
  },
  {
    id: "governance", ar: "الحوكمة", en: "Governance", icon: AlignJustify, to: "/governance",
    items: [
      { id: "board", ar: "مجلس الإدارة", en: "Board of Directors", to: "/governance#board" },
      { id: "policies", ar: "اللوائح والسياسات", en: "Regulations & Policies", to: "/governance#policies" },
      { id: "reports", ar: "التقارير", en: "Reports", to: "/governance#reports" },
    ],
  },
  { id: "membership", ar: "العضويات", en: "Memberships", icon: UsersRound, to: "/membership" },
  {
    id: "volunteer", ar: "التطوع", en: "Volunteering", icon: Handshake, to: "/volunteer",
    items: [
      { id: "opportunities", ar: "فرص التطوع", en: "Opportunities", to: "/volunteer#opportunities" },
      { id: "register", ar: "سجّل متطوعاً", en: "Register as Volunteer", to: "/volunteer#volunteer-form" },
    ],
  },
  { id: "jobs", ar: "التوظيف", en: "Employment", icon: SquarePen, to: "/jobs" },
  {
    id: "media", ar: "المركز الإعلامي", en: "Media Center", icon: Mic, to: "/media",
    items: [
      { id: "news", ar: "آخر الأخبار", en: "Latest News", to: "/media#news" },
    ],
  },
  {
    id: "contact", ar: "اتصل بنا", en: "Contact Us", icon: Phone, to: "/contact",
    items: [
      { id: "message", ar: "راسلنا", en: "Send a Message", to: "/contact#contact" },
      { id: "email", ar: "البريد الإلكتروني", en: "Email", to: "mailto:info@pmg-sa.org" },
    ],
  },
];
