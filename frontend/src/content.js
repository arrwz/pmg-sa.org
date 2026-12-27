import DETAILS from "./newsDetails.json";

export const EXTERNAL = { about: "/about", governance: "/governance", volunteer: "/volunteer", jobs: "/jobs", news: "/media", contact: "/contact", membership: "/membership" };

export const NEWS_URL = "https://www.pmg-sa.org/news/";
export const PARTNERS_URL = "https://www.pmg-sa.org/partners/";
export const ABOUT_URL = "https://www.pmg-sa.org/pages/%D9%85%D9%86-%D9%86%D8%AD%D9%86-who-we-are/";

const RAW_NEWS = [
  { d: { ar: "السبت، 24 يناير 2026", en: "Saturday, 24 January 2026" }, ar: "زيارة المديرية العامة للمواصفات و المقاييس بوزارة التجارة و الصناعة في سلطنة عمان", en: "A visit to the Directorate General for Standards and Metrology at the Ministry of Commerce and Industry in the Sultanate of Oman", img: "/media/gems.jpg" },
  { d: { ar: "السبت، 24 يناير 2026", en: "Saturday, 24 January 2026" }, ar: "زيارة وفد الجمعية إلى مدينة أنتويرب في بلجيكا", en: "A visit by the Association's delegation to the city of Antwerp, Belgium", img: "/media/ring.jpg" },
  { d: { ar: "الاثنين، 19 يناير 2026", en: "Monday, 19 January 2026" }, ar: "زيارة جمعية المعادن الثمينة والاحجار الكريمة لمركز المجوهرات العالمي JTC في مدينة بانكوك", en: "The Precious Metals and Gemstones Association's Visit to the Global Jewelry Center (JTC) in Bangkok", img: "/media/earrings.jpg" },
  { d: { ar: "الاثنين، 19 يناير 2026", en: "Monday, 19 January 2026" }, ar: "زيارة مقر جمعية آسيان لتجارة الأحجار الكريمة و المجوهرات بالمنطقة الصناعية الحرة القريبة من بانكوك", en: "Visit to the Headquarters of the ASEAN Gem and Jewelry Trade Association, in the Free Industrial Zone near Bangkok", img: "/media/bracelet.jpg" },
  { d: { ar: "الاثنين، 19 يناير 2026", en: "Monday, 19 January 2026" }, ar: "التوقيع على مذكرة التفاهم بين جمعية المعادن الثمينة و الأحجار الكريمة و الجمعية الآسيوية للأحجار الكريمة و المجوهرات", en: "Signing of the Memorandum of Understanding with the Asian Gem and Jewelry Association", img: "/media/necklace.jpg" },
  { d: { ar: "الاثنين، 19 يناير 2026", en: "Monday, 19 January 2026" }, ar: "زيارة جمعية قواندونق الصينية للذهب والمجوهرات لجمعية المعادن الثمينة والاحجار الكريمة في الرياض", en: "Visit of the Guangdong Gold and Jewelry Association of China to the Association in Riyadh", img: "/media/goldbars.jpg" },
  { d: { ar: "الاثنين، 19 يناير 2026", en: "Monday, 19 January 2026" }, ar: "افتتاح مقر الجمعية الجديد", en: "Inauguration of the Association's New Headquarters", img: "/media/tiara.jpg" },
  { d: { ar: "الجمعة، 09 يناير 2026", en: "Friday, 09 January 2026" }, ar: "اجتماع الجمعية العمومية العادية وغير العادية 2026", en: "2026 Ordinary and Extraordinary General Assembly Meeting", img: "/media/artisan.jpg" },
];

export const NEWS = RAW_NEWS.map((n, i) => {
  const d = DETAILS[i];
  return { ...n, slug: d.slug, url: d.url, body: { ar: d.ar, en: d.en.length ? d.en : d.ar }, imgs: d.imgs.length ? d.imgs : [n.img] };
});

const UP = "https://customer-assets-cm19k8pv.emergentagent.net/job_jewelry-storefront-1--7gi9dvel/artifacts";
export const GROWTH_IMG = `${UP}/756799316f367e1d_watermarked_img_4773853991490554325.webp`;

export const METALS = [
  {
    key: "gold", img: `${UP}/7abb819b6c397891_watermarked_img_2532667524076050273.webp`, ar: "الذهب", en: "Gold",
    t: {
      ar: ["يتحلى بالخصائص الطبيعية والكيميائية التي تؤهله لأن يُتوّج ملكاً على المعادن، وقد تفرّد بهذه المكانة على باقي المعادن منذ القدم وحتى العصر الحالي.", "الذهب خامل كيميائياً، لا يتأثر بالهواء أو الحرارة أو الرطوبة، لذلك لا يصدأ ولا يتغيّر لونه ولا ينطفئ بريقه، وهو قابل للطرق والسحب، وغير قابل للتآكل، ولا يذوب في الأحماض القوية المفردة.", "يأتي لون الذهب في الطبيعة أصفر، ويمكن الحصول على درجات لونية متعددة مثل الأصفر الباهت والأحمر والأصفر الوردي، وأخيراً اللون البنفسجي."],
      en: ["Its natural and chemical properties have crowned it king of metals, a distinction it has held over all other metals from antiquity to the present day.", "Gold is chemically inert and unaffected by air, heat or humidity, so it never rusts, changes colour or loses its lustre. It is malleable and ductile, resists corrosion and does not dissolve in single strong acids.", "Gold is naturally yellow, and can be worked into a range of shades such as pale yellow, red and rose yellow, and finally violet."],
    },
  },
  {
    key: "silver", img: `${UP}/0fd1d33abbf5f6bc_watermarked_img_7189009669123718775.webp`, ar: "الفضة", en: "Silver",
    t: {
      ar: ["اسم الفضة مشتق من الاسم اللاتيني ARGENTUM ويعني الأبيض اللامع، وتتميز الفضة بثقلها ولمعانها الساطع.", "استُعملت منذ فجر التاريخ عملةً نقدية، كما استُعملت في صنع الحلي والأواني والطلاء، وبسبب ندرتها وخواصها الكيميائية والفيزيائية اعتُبرت من المعادن الثمينة مثل الذهب والبلاتين.", "تُستخدم الفضة حالياً في صنع الحلي الفضية سواء في التصاميم الشعبية والتراثية أو التصاميم الحديثة، وتُضاف إليها معادن أخرى لتقسيتها مثل النحاس والنيكل والكروم بنسب متعارف عليها كما في الذهب."],
      en: ["The name derives from the Latin ARGENTUM, meaning shining white. Silver is distinguished by its weight and brilliant lustre.", "Since the dawn of history it has served as currency and been used for jewellery, vessels and plating. Its rarity and chemical and physical properties place it among the precious metals alongside gold and platinum.", "Today silver is used for jewellery in both folk and heritage designs and modern ones, alloyed with metals such as copper, nickel and chromium in established proportions, as with gold."],
    },
  },
  {
    key: "platinum", img: `${UP}/f1929b9a7ac1cdfc_watermarked_img_1642839780891141658.webp`, ar: "البلاتين", en: "Platinum",
    t: {
      ar: ["يُعدّ البلاتين الأحدث عهداً في عالم المجوهرات الراقية، ويراه البعض المعدن الثمين المتفوّق على الذهب والفضة، بل إن البعض يرى أن الأحجار الكريمة النادرة لا ينبغي أن تُركّب إلا عليه لندرة الاثنين معاً.", "أُطلق عليه اسم «الفضة الفجّة» أي غير الناضجة، وجاء هذا الاسم من المستكشفين الإسبان الذين وجدوه في أمريكا الجنوبية بادئ الأمر، ثم عُرف منذ القرن الثامن عشر معدناً جديداً.", "يمنح البلاتين بندرته ومتانته الصائغَ ومُقتني المجوهرات قوةً تحمي الأحجار الكريمة من السقوط أو الكسر. ويوجد متحداً مع عناصر معدنية نادرة تُعرف بمعادن مجموعة البلاتين PGM: البلاتين والروديوم والبلاديوم والإيريديوم والروثينيوم والأوزميوم."],
      en: ["Platinum is the youngest metal in the world of fine jewellery. Some consider it superior to gold and silver, and some hold that rare gemstones should be set in nothing else, given the rarity of both.", "It was called \"unripe silver\" by the Spanish explorers who first found it in South America, and from the eighteenth century it became recognised as a new metal.", "Its rarity and durability give jewellers and collectors a strength that protects gemstones from falling or breaking. It occurs alongside rare elements known as the platinum group metals (PGM): platinum, rhodium, palladium, iridium, ruthenium and osmium."],
    },
  },
  {
    key: "emerald", img: `${UP}/176b91cccda9e3f7_watermarked_img_18124946318965042684.webp`, ar: "الزمرد", en: "Emerald",
    t: {
      ar: ["تتراوح ألوان الزمرد بين الأخضر الزجاجي الذي يُطلق عليه VITREOUS سواء كان مركّز اللون أو خفيفاً، والأخضر العشبي المتدرّج الذي يُطلق عليه RESINOUS.", "والزمرد حجر سريع الكسر ويتأثر بسهولة بالحرارة، مما قد يؤدي أحياناً إلى تصدّعه وانكساره."],
      en: ["Emerald colours range from a glassy green known as VITREOUS, whether deeply or lightly saturated, to a graduated grassy green known as RESINOUS.", "Emerald is a brittle stone that is easily affected by heat, which can sometimes cause it to crack and break."],
    },
  },
  {
    key: "diamond", img: `${UP}/9fa7ef0ee9215f43_watermarked_img_6461082308883900934.webp`, ar: "الألماس", en: "Diamond",
    t: {
      ar: ["أخذ الألماس وضعه الطبيعي ومكانته الرفيعة على سائر الأحجار الكريمة، وزُيّنت به قطع المجوهرات من تيجان وعقود زوجات البلاط الملكي وغيرها في أوروبا خاصة ومختلف البلاد عامة، وأصبح رمزاً للفرح والرفاهية والذكريات الجميلة والمناسبات السعيدة.", "يتكوّن الألماس عبر ملايين السنين من الكربون النقي، وهو عنصر لا فلزي ثنائي الشكل."],
      en: ["Diamond has earned its natural standing and lofty place above all other gemstones. It has adorned tiaras and necklaces of royal court consorts in Europe in particular and across many lands, becoming a symbol of joy, luxury, cherished memories and happy occasions.", "Diamond forms over millions of years from pure carbon, a non-metallic dimorphic element."],
    },
  },

];

export const DESIGNS = [
  { img: "/media/v2/craft_1.jpg", ar: "طرق الصفائح الذهبية", en: "Forging gold sheet", mat: { ar: "مهارة الطرق والتشكيل", en: "The art of hammering and shaping" } },
  { img: "/media/v2/craft_2.jpg", ar: "قلادة نجدية تراثية", en: "Najdi heritage necklace", mat: { ar: "ذهب مخرم ومسكوكات", en: "Filigree gold and coins" } },
  { img: "/media/v2/craft_3.jpg", ar: "ترصيع الأحجار يدوياً", en: "Hand stone setting", mat: { ar: "دقة الترصيع في الذهب", en: "Precision setting in gold" } },
  { img: "/media/v2/craft_4.jpg", ar: "صهر الذهب وصبّه", en: "Melting and casting gold", mat: { ar: "من البوتقة إلى القالب", en: "From crucible to mould" } },
  { img: "/media/v2/craft_5.jpg", ar: "حُلي بدوية تراثية", en: "Bedouin heritage jewellery", mat: { ar: "فضة وفيروز وعقيق", en: "Silver, turquoise and carnelian" } },
  { img: "/media/v2/craft_6.jpg", ar: "نقش الزخارف العربية", en: "Engraving arabesques", mat: { ar: "نقش يدوي على الذهب", en: "Hand engraving on gold" } },
];

export const PARTNERS = [
  { ar: "جمعية الأزياء", en: "Fashion Association", logo: "/media/partners/fashion.png" },
  { ar: "مركز الإعلام والدراسات العربية الروسية", en: "Center of Information & Arabian Russian Studies", logo: "/media/partners/ciars.jpg" },
  { ar: "مجوهرات المحيسن", en: "Almuhaisen Jewelry", logo: "/media/partners/almuhaisen.jpg" },
];

export const T = {
  ar: {
    name: "جمعية المعادن الثمينة والأحجار الكريمة",
    short: "المعادن الثمينة",
    nav: [["top", "الرئيسية"], ["about", "عن الجمعية"], ["governance", "الحوكمة"], ["membership", "العضويات"], ["volunteer", "التطوع"], ["jobs", "التوظيف"], ["news", "المركز الإعلامي"], ["contact", "اتصل بنا"]],
    switchTo: "EN",
    heroOver: "المملكة العربية السعودية",
    heroLines: ["جمعية المعادن الثمينة", "والأحجار الكريمة"],
    heroSub: "نعمل على تطوير قطاع المعادن الثمينة والأحجار الكريمة في المملكة العربية السعودية، وتعزيز نموه وتمكين العاملين فيه.",
    heroCta: "عن الجمعية",
    heroCta2: "استكشف القطاع",
    scroll: "مرّر",
    marquee: ["الذهب", "الألماس", "الزمرد", "الياقوت", "البلاتين", "الفضة", "اللؤلؤ", "الصياغة"],
    aboutOver: "نبذة عنا",
    aboutTitle: "إرثٌ يُصاغ بعناية، وقطاعٌ يتألق بأهله",
    aboutBody: "جمعية غير ربحية تُعنى بقطاع المعادن الثمينة والأحجار الكريمة في المملكة العربية السعودية، وتهدف إلى تطوير القطاع، ورفع كفاءة العاملين فيه، ودعم المصممين والحرفيين، ونشر الوعي بأهمية القطاع ودوره في الاقتصاد الوطني.",
    pillars: [["تطوير القطاع", "الارتقاء بمنظومة المعادن الثمينة والأحجار الكريمة في المملكة."], ["رفع الكفاءة", "تعزيز القدرات الفنية والإدارية للعاملين في القطاع."], ["دعم المبدعين", "تمكين المصممين والحرفيين وتشجيع الإبداع والابتكار."], ["نشر الوعي", "إبراز دور القطاع الحيوي في دعم الاقتصاد الوطني."]],
    aboutLink: "اقرأ المزيد",
    creOver: "المعادن والأحجار",
    creTitle: "عالمٌ من الضوء والمعدن",
    creSub: "تعرّف على أبرز المعادن الثمينة والأحجار الكريمة وخصائصها.",
    cre: ["الأحجار الكريمة", "أقراط الياقوت الأزرق", "خاتم الألماس", "سوار الذهب", "سبائك الذهب", "حِرفة الصائغ"],
    view: "عرض",
    newsOver: "آخر الأخبار",
    newsTitle: "تعرّف على آخر الأخبار",
    allNews: "عرض كافة الأخبار",
    partOver: "شركاء النجاح",
    partTitle: "شراكات تصنع الأثر",
    allPartners: "عرض كافة الشركاء",
    conOver: "تواصل معنا",
    conTitle: "راسلنا",
    conSub: "يسعدنا تواصلكم واستقبال استفساراتكم ومقترحاتكم.",
    f: { name: "الاسم الكامل", email: "البريد الإلكتروني", phone: "رقم الجوال", subject: "الموضوع", message: "رسالتك", send: "إرسال الرسالة", sending: "جارٍ الإرسال…" },
    ok: "تم استلام رسالتك، شكراً لتواصلك.",
    err: "تعذّر الإرسال، حاول مرة أخرى.",
    req: "يرجى تعبئة الاسم والبريد والرسالة.",
    footTag: "نعمل على تطوير قطاع المعادن الثمينة والأحجار الكريمة في المملكة.",
    rights: "جميع الحقوق محفوظة",
    desOver: "معرض المصممين",
    mem: {
      over: "العضويات", title: ["انضم إلى", "الجمعية العمومية"],
      sub: "كن جزءًا من منظومة تطوير قطاع المعادن الثمينة والأحجار الكريمة في المملكة.",
      catsOver: "فئات العضوية", catsTitle: "اختر العضوية التي تناسبك",
      cats: {
        regular: { name: "عضوية عادية", desc: "للعاملين في قطاع المعادن الثمينة والأحجار الكريمة والمهتمين به، وتمنح العضو حق المشاركة الكاملة في الجمعية العمومية.", perks: ["حضور اجتماعات الجمعية العمومية والتصويت على قراراتها", "حق الترشح لعضوية مجلس الإدارة وفق اللائحة", "أولوية المشاركة في البرامج التدريبية وورش العمل", "مزايا خاصة في المعارض والفعاليات التي تنظمها الجمعية"], terms: ["أن يكون سعودي الجنسية وأتمّ 18 عامًا", "أن يكون من العاملين أو المهتمين بالقطاع", "سداد رسوم الاشتراك السنوي المعتمدة"] },
        affiliate: { name: "عضوية منتسبة", desc: "للأفراد والمنشآت الراغبين في دعم أهداف الجمعية والاستفادة من برامجها، دون حق التصويت أو الترشح.", perks: ["حضور اجتماعات الجمعية العمومية دون حق التصويت", "المشاركة في البرامج التدريبية والفعاليات", "تلقّي النشرات والتقارير الدورية عن القطاع", "فرص التواصل مع المختصين والشركاء"], terms: ["الاهتمام بمجال المعادن الثمينة والأحجار الكريمة", "تعبئة طلب الانضمام ببيانات صحيحة", "سداد رسوم الاشتراك السنوي المعتمدة"] },
      },
      perksLabel: "المزايا", cardLabel: "بطاقة عضوية", cardNo: "رقم العضوية", cardSince: "عضو منذ", cardWelcome: "أهلًا بك عضوًا في الجمعية", cardDownload: "تنزيل البطاقة", cardPrint: "طباعة", cardNotFound: "البطاقة غير موجودة", scan: "امسح للتحقق", verTitle: "التحقق من العضوية", valid: "عضوية سارية", invalid: "عضوية غير سارية", verNote: "تم التحقق من سجلات الجمعية بتاريخ", login: "دخول الإدارة", termsLabel: "الشروط", note: "* المزايا والشروط المعروضة مبدئية، وتخضع للائحة العضوية المعتمدة من الجمعية.",
      apply: "قدّم طلبًا مبدئيًا", formOver: "طلب انضمام مبدئي", formTitle: "ابدأ رحلتك معنا",
      formSub: "هذا طلب مبدئي، وسيتواصل معك فريق الجمعية لاستكمال إجراءات العضوية. ستصلك رسالة تأكيد على بريدك فور التقديم.",
      f: { name: "الاسم الرباعي", national_id: "رقم الهوية / الإقامة", birth_date: "تاريخ الميلاد", gender: "الجنس", male: "ذكر", female: "أنثى", nationality: "الجنسية", job_title: "المسمى الوظيفي", education: "المؤهل العلمي", experience: "سنوات الخبرة في القطاع", secPersonal: "البيانات الشخصية", secContact: "بيانات التواصل", secWork: "البيانات المهنية", required: "* حقول إلزامية", errs: { name: "اكتب الاسم كاملًا", national_id: "رقم الهوية 10 أرقام يبدأ بـ 1 أو 2", birth_date: "يجب أن يكون العمر 18 عامًا أو أكثر", gender: "اختر الجنس", nationality: "اكتب الجنسية", email: "بريد إلكتروني غير صحيح", phone: "رقم جوال سعودي يبدأ بـ 05", city: "اكتب المدينة", organization: "اكتب جهة العمل" }, email: "البريد الإلكتروني", phone: "رقم الجوال", city: "المدينة", organization: "جهة العمل", activity: "مجال النشاط", notes: "ملاحظات إضافية", category: "فئة العضوية", send: "إرسال الطلب", sending: "جارٍ الإرسال…" },
      ok: "تم استلام طلبك، سنتواصل معك قريبًا.", req: "يرجى تصحيح الحقول المظللة باللون الأحمر.", err: "تعذّر الإرسال، تأكد من البيانات وحاول مجددًا.",
    },
    desTitle: "أيادٍ سعودية تصوغ الحُلي",
    desSub: "إبداع محلي.. وحرفية تتوارثها الأجيال",
    designer: "[اسم المصمم/ة]",
    drag: "اسحب للاستكشاف",
    back: "العودة إلى الأخبار",
    gallery: "ألبوم الصور",
    source: "المصدر: موقع الجمعية",
    prev: "الخبر السابق",
    next: "الخبر التالي",
    notFound: "الخبر غير موجود",
    admin: { idLabel: "الهوية", male: "ذكر", female: "أنثى", years: "سنوات", staffNote: "حساب موظف: القبول والرفض والحذف للمدير فقط", users: "المستخدمون والصلاحيات", roleAdmin: "مدير (كل الصلاحيات)", roleStaff: "موظف (عرض ورد ومراجعة)", addUser: "إضافة مستخدم", userName: "الاسم", userPass: "كلمة مرور (8 أحرف أو أكثر)", userAdded: "تمت إضافة المستخدم", userFailed: "تعذّرت الإضافة: تحقق من البريد وكلمة المرور", you: "أنت", stats: { applications_week: "طلبات عضوية هذا الأسبوع", applications_pending: "طلبات بانتظار القرار", messages_week: "رسائل هذا الأسبوع", messages_unread: "رسائل غير مقروءة" }, confirmDecision: { accepted: "سيتم إرسال بريد قبول إلى المتقدم الآن. متابعة؟", rejected: "سيتم إرسال بريد اعتذار إلى المتقدم الآن. متابعة؟" }, decisionSent: "تم تحديث الحالة وإرسال البريد للمتقدم", decisionFailed: "تم تحديث الحالة لكن تعذّر إرسال البريد", updateFailed: "تعذّر تحديث الحالة", notified: "أُرسل إشعار القرار للمتقدم", export: "تنزيل Excel", applications: "طلبات العضوية", messages: "الرسائل", reviewing: "قيد المراجعة", accepted: "مقبول", rejected: "مرفوض", title: "لوحة الإدارة", login: "دخول الإدارة", email: "البريد الإلكتروني", password: "كلمة المرور", signIn: "تسجيل الدخول", logout: "تسجيل الخروج", all: "الكل", new: "جديدة", read: "مقروءة", replied: "تم الرد", empty: "لا توجد رسائل", pick: "اختر رسالة لعرضها", reply: "اكتب ردّك هنا…", sendReply: "الرد عبر البريد", markRead: "تعليم كمقروءة", del: "حذف", yourReply: "ردّك السابق", deleted: "تم حذف الرسالة", saved: "تم حفظ الرد وفتح بريدك لإرساله", bad: "بيانات الدخول غير صحيحة" },
  },
  en: {
    name: "Precious Metals & Gemstones Association",
    short: "Precious Metals",
    nav: [["top", "Home"], ["about", "About Us"], ["governance", "Governance"], ["membership", "Membership"], ["volunteer", "Volunteering"], ["jobs", "Employment"], ["news", "Media Center"], ["contact", "Contact Us"]],
    switchTo: "عربي",
    heroOver: "Kingdom of Saudi Arabia",
    heroLines: ["Precious Metals", "& Gemstones"],
    heroSub: "We work to develop the precious metals and gemstones sector in the Kingdom of Saudi Arabia, foster its growth and empower those who work in it.",
    heroCta: "About the Association",
    heroCta2: "Explore the sector",
    scroll: "Scroll",
    marquee: ["Gold", "Diamond", "Emerald", "Ruby", "Platinum", "Silver", "Pearl", "Goldsmithing"],
    aboutOver: "Who we are",
    aboutTitle: "A heritage set with care, a sector that shines through its people",
    aboutBody: "A non-profit association dedicated to the precious metals and gemstones sector in Saudi Arabia. It aims to develop the sector, raise the competence of its workers, support designers and artisans, and spread awareness of the sector's role in the national economy.",
    pillars: [["Develop the sector", "Elevating the precious metals and gemstones ecosystem in the Kingdom."], ["Raise competence", "Strengthening technical and managerial capabilities."], ["Support creators", "Empowering designers and artisans, encouraging innovation."], ["Spread awareness", "Highlighting the sector's vital role in the national economy."]],
    aboutLink: "Read more",
    creOver: "Metals & Gemstones",
    creTitle: "A world of light and metal",
    creSub: "Discover the leading precious metals and gemstones and their properties.",
    cre: ["Precious gemstones", "Sapphire earrings", "Diamond solitaire", "Gold bangle", "Gold bullion", "The jeweler's craft"],
    view: "View",
    newsOver: "Latest News",
    newsTitle: "Discover the latest news",
    allNews: "View all news",
    partOver: "Success Partners",
    partTitle: "Partnerships that make an impact",
    allPartners: "View all partners",
    conOver: "Contact us",
    conTitle: "Write to us",
    conSub: "We are delighted to receive your enquiries and suggestions.",
    f: { name: "Full name", email: "Email address", phone: "Mobile number", subject: "Subject", message: "Your message", send: "Send message", sending: "Sending…" },
    ok: "Your message has been received. Thank you.",
    err: "Could not send, please try again.",
    req: "Please fill in name, email and message.",
    footTag: "Developing the precious metals and gemstones sector in the Kingdom.",
    rights: "All rights reserved",
    desOver: "Designers Gallery",
    mem: {
      over: "Membership", title: ["Join the", "General Assembly"],
      sub: "Become part of the ecosystem developing the precious metals and gemstones sector in the Kingdom.",
      catsOver: "Membership categories", catsTitle: "Choose the membership that fits you",
      cats: {
        regular: { name: "Regular Membership", desc: "For professionals and enthusiasts in the precious metals and gemstones sector, granting full participation in the General Assembly.", perks: ["Attend General Assembly meetings and vote on resolutions", "Eligibility to run for the Board of Directors per the bylaws", "Priority access to training programmes and workshops", "Special benefits at exhibitions and events organised by the Association"], terms: ["Saudi national aged 18 or over", "Working in or interested in the sector", "Payment of the approved annual fee"] },
        affiliate: { name: "Affiliate Membership", desc: "For individuals and organisations who wish to support the Association's goals and benefit from its programmes, without voting or candidacy rights.", perks: ["Attend General Assembly meetings without voting rights", "Take part in training programmes and events", "Receive periodic sector newsletters and reports", "Networking with experts and partners"], terms: ["Interest in precious metals and gemstones", "Complete the application with accurate details", "Payment of the approved annual fee"] },
      },
      perksLabel: "Benefits", cardLabel: "MEMBERSHIP CARD", cardNo: "Member No.", cardSince: "Member since", cardWelcome: "WELCOME TO THE ASSOCIATION", cardDownload: "Download card", cardPrint: "Print", cardNotFound: "Card not found", scan: "Scan to verify", verTitle: "Membership verification", valid: "Valid membership", invalid: "Membership not valid", verNote: "Verified against Association records on", login: "Admin login", termsLabel: "Requirements", note: "* Benefits and requirements shown are preliminary and subject to the Association's approved membership bylaws.",
      apply: "Submit a preliminary application", formOver: "Preliminary application", formTitle: "Begin your journey with us",
      formSub: "This is a preliminary application; the Association team will contact you to complete the membership process. A confirmation email will be sent to you right away.",
      f: { name: "Full name", national_id: "National ID / Iqama", birth_date: "Date of birth", gender: "Gender", male: "Male", female: "Female", nationality: "Nationality", job_title: "Job title", education: "Education", experience: "Years of experience in the sector", secPersonal: "Personal details", secContact: "Contact details", secWork: "Professional details", required: "* Required fields", errs: { name: "Enter your full name", national_id: "ID must be 10 digits starting with 1 or 2", birth_date: "You must be 18 or older", gender: "Select gender", nationality: "Enter nationality", email: "Invalid email", phone: "Saudi mobile starting with 05", city: "Enter city", organization: "Enter employer" }, email: "Email address", phone: "Mobile number", city: "City", organization: "Employer", activity: "Field of activity", notes: "Additional notes", category: "Membership category", send: "Submit application", sending: "Sending…" },
      ok: "Your application has been received. We will contact you soon.", req: "Please fix the fields highlighted in red.", err: "Could not send. Check your details and try again.",
    },
    desTitle: "Saudi hands crafting jewellery",
    desSub: "Local creativity.. craftsmanship passed down through generations",
    designer: "[Designer name]",
    drag: "Drag to explore",
    back: "Back to news",
    gallery: "Photo album",
    source: "Source: Association website",
    prev: "Previous story",
    next: "Next story",
    notFound: "Story not found",
    admin: { idLabel: "ID", male: "Male", female: "Female", years: "yrs", staffNote: "Staff account: accept, reject and delete are admin-only", users: "Users & permissions", roleAdmin: "Admin (full access)", roleStaff: "Staff (view, reply, review)", addUser: "Add user", userName: "Name", userPass: "Password (8+ characters)", userAdded: "User added", userFailed: "Could not add: check email and password", you: "You", stats: { applications_week: "Applications this week", applications_pending: "Awaiting decision", messages_week: "Messages this week", messages_unread: "Unread messages" }, confirmDecision: { accepted: "An acceptance email will be sent to the applicant now. Continue?", rejected: "A decline email will be sent to the applicant now. Continue?" }, decisionSent: "Status updated and email sent to the applicant", decisionFailed: "Status updated but the email could not be sent", updateFailed: "Could not update status", notified: "Decision email sent to applicant", export: "Download Excel", applications: "Applications", messages: "Messages", reviewing: "Reviewing", accepted: "Accepted", rejected: "Rejected", title: "Dashboard", login: "Admin sign in", email: "Email", password: "Password", signIn: "Sign in", logout: "Sign out", all: "All", new: "New", read: "Read", replied: "Replied", empty: "No messages", pick: "Select a message to view", reply: "Write your reply…", sendReply: "Reply by email", markRead: "Mark as read", del: "Delete", yourReply: "Your previous reply", deleted: "Message deleted", saved: "Reply saved, your email app is opening", bad: "Invalid credentials" },
  },
};
