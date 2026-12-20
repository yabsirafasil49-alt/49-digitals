export const locales = ["en", "de", "ar", "zh", "ja"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "EN",
  de: "DE",
  ar: "AR",
  zh: "中文",
  ja: "日本語",
};

export const localeLabels: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  ar: "العربية",
  zh: "简体中文",
  ja: "日本語",
};

/** BCP-47 tag used for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = { en: "en", de: "de", ar: "ar", zh: "zh-Hans", ja: "ja" };

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = { en: "en_US", de: "de_DE", ar: "ar_AR", zh: "zh_CN", ja: "ja_JP" };

const en = {
  meta: {
    title: "Website Developer & Web Design Studio | 49 Digital",
    description:
      "49 Digital is an independent website developer and web design studio building fast, elegant websites for ambitious schools, clinics, hotels, and professional firms worldwide.",
  },
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    studio: "Studio",
    contact: "Contact",
    cta: "Start a project",
    menu: "Menu",
  },
  hero: {
    availability: "Taking on three projects for Q1 2027",
    locale: "Independent studio · Worldwide",
    titleTop: "We build digital",
    titleEm: "experiences",
    titleBottom: "that move businesses forward.",
    intro:
      "49 Digital is an independent web studio for ambitious schools, clinics, hotels, and professional firms. We combine sharp strategy, restrained design, and careful engineering.",
    primary: "Start a project",
    secondary: "Selected work",
    scroll: "Scroll",
  },
  marquee: ["Strategy", "Design", "Development", "Care", "Clarity", "Craft"],
  stats: [
    { value: "100%", label: "Remote collaboration" },
    { value: "3–5", label: "Weeks to launch" },
    { value: "1:1", label: "Direct with the designer" },
  ],
  work: {
    eyebrow: "Selected work",
    title: "Work made with",
    titleEm: "intention.",
    note:
      "A small selection of concept projects that show how we think. Real client work will replace these as the studio grows.",
    concept: "Concept",
    cta: "Have a project that deserves this level of care?",
    ctaButton: "Let's talk",
    projects: [
      {
        index: "01",
        name: "Aurelia House",
        type: "Boutique hospitality",
        year: "2026",
        summary:
          "A restrained, image-led website for a twelve-room guest house. Built to make a small property feel unmistakably considered.",
        tags: ["Art direction", "Web design", "Development"],
      },
      {
        index: "02",
        name: "Northbridge School",
        type: "Independent education",
        year: "2026",
        summary:
          "An admissions-focused experience that helps parents understand the school in minutes and begin an application without friction.",
        tags: ["UX strategy", "Web design", "CMS"],
      },
      {
        index: "03",
        name: "Meridian Clinic",
        type: "Private healthcare",
        year: "2026",
        summary:
          "A calm, accessible digital front door for a multi-site clinic, with clear service pathways and effortless appointment enquiries.",
        tags: ["Accessibility", "Web design", "Development"],
      },
    ],
  },
  services: {
    eyebrow: "What we do",
    titleTop: "Four ways we help",
    titleBottom: "you move forward.",
    lede:
      "Every engagement is direct, focused, and built around your business — not a template.",
    items: [
      {
        number: "01",
        title: "Brand websites",
        description:
          "A complete digital home for your business. Strategy, copy direction, design, and development — built to earn trust and convert visitors into enquiries.",
        items: ["Up to 8 pages", "Custom design system", "CMS-ready build", "SEO foundations"],
      },
      {
        number: "02",
        title: "Landing pages",
        description:
          "One page, one clear action. Ideal for a new offer, a campaign, or a business that needs a sharper first impression without a full rebuild.",
        items: ["Conversion-led structure", "Copy guidance", "Fast static build", "Analytics setup"],
      },
      {
        number: "03",
        title: "Website redesign",
        description:
          "Keep what works and rebuild what does not. We improve clarity, speed, mobile experience, and the quality of every customer touchpoint.",
        items: ["Experience audit", "Visual redesign", "Performance fixes", "Migration support"],
      },
      {
        number: "04",
        title: "Care & growth",
        description:
          "A quiet partnership after launch. Content updates, small improvements, monitoring, and a monthly review of what is actually working.",
        items: ["Monthly updates", "Uptime monitoring", "Performance checks", "Priority support"],
      },
    ],
  },
  process: {
    eyebrow: "The process",
    titleTop: "Calm, clear, and",
    titleEm: "carefully made.",
    lede:
      "A simple four-step process designed to keep you informed and involved — without endless meetings.",
    steps: [
      { number: "01", title: "Discover", text: "We begin with a focused conversation about your business, your customers, and what the website must achieve. No assumptions, no generic brief." },
      { number: "02", title: "Direction", text: "You receive a clear creative direction: page structure, visual language, and the story we will tell. We agree before a single page is built." },
      { number: "03", title: "Design", text: "Every screen is designed for clarity and confidence. You review the work in context, on real devices, with room for thoughtful revision." },
      { number: "04", title: "Build & launch", text: "The site is developed with performance, accessibility, and search in mind. We test, refine, and hand over a system you can actually use." },
    ],
    note:
      "Most projects take three to five weeks from first conversation to launch. You always know what is happening, what comes next, and what is expected of you.",
  },
  about: {
    eyebrow: "The studio",
    titleTop: "Small by design.",
    titleEm: "Serious about craft.",
    body: [
      "49 Digital is an independent studio built on a simple belief: a small business deserves the same care, clarity, and quality as a company ten times its size.",
      "We work remotely with clients across the world, keeping the process direct. No account managers, no handoffs, no diluted vision. You speak with the person designing and building your site.",
      "The name 49 is a quiet reminder that the most memorable work rarely follows the expected path. It is also the number of countries we have set out to serve — one considered project at a time.",
    ],
    role: "Founder & Web Designer",
    portraitLabel: "Independent web studio",
    location: "Remote studio · Ethiopia · Working worldwide",
  },
  contact: {
    eyebrow: "Start a project",
    titleTop: "Let's make something",
    titleEm: "worth remembering.",
    intro:
      "Tell us a little about your business and what you need. We reply to every serious enquiry within one business day.",
    whatsapp: "Message on WhatsApp",
    telegram: "Message on Telegram",
    availability: "Taking on three projects for Q1 2027",
    name: "Your name",
    namePlaceholder: "Jane Smith",
    email: "Email address",
    emailPlaceholder: "jane@company.com",
    company: "Business name",
    companyPlaceholder: "Company or school",
    budget: "Budget range",
    budgetPlaceholder: "Select a range",
    budgetOptions: ["Under $250", "$250 – $400", "$400 – $700", "$700 – $1,000", "$1,000 – $1,500", "Above $1,500"],
    project: "What do you need?",
    projectPlaceholder: "Select a service",
    projectOptions: ["Brand website", "Landing page", "Website redesign", "Care & growth", "Something else"],
    message: "A little about the project",
    messagePlaceholder: "What are you building, and what should the website achieve?",
    submit: "Send enquiry",
    sending: "Sending...",
    smallPrint: "By sending this form you agree to be contacted about your enquiry. No newsletters, no sharing your details.",
    error: "We could not send your message just now. Please try again or contact us directly by email.",
    emailDirect: "Email us directly",
    success: "Thank you. Your note has arrived — we will reply within one business day.",
  },
  footer: {
    statement: "Fast, elegant websites for businesses that refuse to blend in.",
    cta: "Start a project",
    rights: "All rights reserved.",
    credit: "Designed & built with care.",
  },
  langNote: "Language",
} as const;

// Widen the literal English strings so other locales can supply their own text
// while still being checked for the same shape.
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly unknown[]
        ? { readonly [K in keyof T]: Widen<T[K]> }
        : T extends object
          ? { readonly [K in keyof T]: Widen<T[K]> }
          : T;

export type Dictionary = Widen<typeof en>;

const ar: Dictionary = {
  meta: {
    title: "مطور مواقع واستوديو تصميم ويب | 49 ديجيتال",
    description: "49 ديجيتال استوديو ويب مستقل يصمم مواقع سريعة وأنيقة للمدارس والعيادات والفنادق والشركات المهنية حول العالم.",
  },
  nav: { work: "أعمالنا", services: "الخدمات", process: "طريقة العمل", studio: "الاستوديو", contact: "تواصل", cta: "ابدأ مشروعاً", menu: "القائمة" },
  hero: {
    availability: "نستقبل ثلاثة مشاريع للربع الأول من 2027",
    locale: "استوديو مستقل · حول العالم",
    titleTop: "نصنع تجارب",
    titleEm: "رقمية",
    titleBottom: "تدفع الأعمال إلى الأمام.",
    intro: "49 ديجيتال استوديو ويب مستقل للمدارس والعيادات والفنادق والشركات المهنية الطموحة. نجمع بين الاستراتيجية الواضحة والتصميم الهادئ والهندسة الدقيقة.",
    primary: "ابدأ مشروعاً",
    secondary: "أعمال مختارة",
    scroll: "مرّر",
  },
  marquee: ["استراتيجية", "تصميم", "تطوير", "عناية", "وضوح", "إتقان"],
  stats: [
    { value: "100%", label: "تعاون عن بُعد" },
    { value: "3–5", label: "أسابيع للإطلاق" },
    { value: "1:1", label: "مباشرة مع المصمم" },
  ],
  work: {
    eyebrow: "أعمال مختارة",
    title: "عمل مصنوع",
    titleEm: "بنيّة.",
    note: "مجموعة صغيرة من المشاريع المفاهيمية التي توضح طريقة تفكيرنا. ستحل أعمال العملاء الحقيقية مكانها مع نمو الاستوديو.",
    concept: "مفهوم",
    cta: "لديك مشروع يستحق هذا القدر من العناية؟",
    ctaButton: "لنتحدث",
    projects: [
      { index: "01", name: "أوريليا هاوس", type: "ضيافة boutique", year: "2026", summary: "موقع هادئ يعتمد على الصور لبيت ضيافة من اثنتي عشرة غرفة. صُمم ليمنح عقاراً صغيراً حضوراً مدروساً بلا مبالغة.", tags: ["إدارة فنية", "تصميم ويب", "تطوير"] },
      { index: "02", name: "مدرسة نورثبريدج", type: "تعليم مستقل", year: "2026", summary: "تجربة تركز على القبول تساعد الآباء على فهم المدرسة في دقائق وبدء طلب الالتحاق بسهولة.", tags: ["استراتيجية UX", "تصميم ويب", "نظام إدارة محتوى"] },
      { index: "03", name: "عيادة ميريديان", type: "رعاية صحية خاصة", year: "2026", summary: "بوابة رقمية هادئة وسهلة الوصول لعيادة متعددة الفروع، بمسارات خدمات واضحة وطلب مواعيد سلس.", tags: ["إتاحة", "تصميم ويب", "تطوير"] },
    ],
  },
  services: {
    eyebrow: "ما نقدمه",
    titleTop: "أربع طرق نساعدك",
    titleBottom: "على التقدم.",
    lede: "كل مشروع مباشر ومركز ومبني حول عملك — لا حول قالب جاهز.",
    items: [
      { number: "01", title: "مواقع العلامات", description: "بيت رقمي كامل لعملك. استراتيجية وتوجيه للمحتوى وتصميم وتطوير — مبني لكسب الثقة وتحويل الزوار إلى استفسارات.", items: ["حتى 8 صفحات", "نظام تصميم مخصص", "بناء جاهز لإدارة المحتوى", "أساسيات SEO"] },
      { number: "02", title: "صفحات الهبوط", description: "صفحة واحدة وإجراء واحد واضح. مثالية لعرض جديد أو حملة أو عمل يحتاج إلى انطباع أول أقوى دون إعادة بناء كاملة.", items: ["هيكل يقود التحويل", "إرشاد المحتوى", "بناء سريع", "إعداد التحليلات"] },
      { number: "03", title: "إعادة تصميم الموقع", description: "نحتفظ بما ينجح ونعيد بناء ما لا ينجح. نحسن الوضوح والسرعة وتجربة الهاتف وجودة كل نقطة تواصل.", items: ["تدقيق التجربة", "إعادة تصميم بصرية", "إصلاح الأداء", "دعم الانتقال"] },
      { number: "04", title: "العناية والنمو", description: "شراكة هادئة بعد الإطلاق. تحديثات المحتوى والتحسينات الصغيرة والمراقبة ومراجعة شهرية لما ينجح فعلاً.", items: ["تحديثات شهرية", "مراقبة التشغيل", "فحوص الأداء", "دعم أولوية"] },
    ],
  },
  process: {
    eyebrow: "طريقة العمل",
    titleTop: "هادئة وواضحة",
    titleEm: "ومصنوعة بعناية.",
    lede: "عملية بسيطة من أربع خطوات تبقيك على اطلاع ومشاركة — دون اجتماعات لا تنتهي.",
    steps: [
      { number: "01", title: "الاكتشاف", text: "نبدأ بحوار مركز حول عملك وعملائك وما يجب أن يحققه الموقع. بلا افتراضات وبلا brief عام." },
      { number: "02", title: "الاتجاه", text: "تتلقى اتجاهاً إبداعياً واضحاً: هيكل الصفحات واللغة البصرية والقصة التي سنرويها. نتفق قبل بناء أي صفحة." },
      { number: "03", title: "التصميم", text: "كل شاشة مصممة للوضوح والثقة. تراجع العمل في سياقه وعلى أجهزة حقيقية مع مساحة للتعديل المدروس." },
      { number: "04", title: "البناء والإطلاق", text: "نطور الموقع مع مراعاة الأداء والإتاحة والبحث. نختبر ونحسّن ونسلّم نظاماً يمكنك استخدامه فعلاً." },
    ],
    note: "معظم المشاريع تستغرق من ثلاثة إلى خمسة أسابيع من أول محادثة حتى الإطلاق. تعرف دائماً ما يحدث وما سيأتي وما هو مطلوب منك.",
  },
  about: {
    eyebrow: "الاستوديو",
    titleTop: "صغير بالتصميم.",
    titleEm: "جاد في الإتقان.",
    body: [
      "49 ديجيتال استوديو مستقل مبني على فكرة بسيطة: العمل الصغير يستحق نفس العناية والوضوح والجودة التي يحصل عليها عمل أكبر منه بعشر مرات.",
      "نعمل عن بُعد مع عملاء حول العالم، ونبقي العملية مباشرة. لا مديري حسابات ولا تسليمات متعددة ولا رؤية مخففة. تتحدث مع الشخص الذي يصمم ويبني موقعك.",
      "الاسم 49 تذكير هادئ بأن العمل الأكثر رسوخاً في الذاكرة نادراً ما يسير في الطريق المتوقع. وهو أيضاً عدد البلدان التي عزمنا على خدمتها — مشروعاً مدروساً في كل مرة.",
    ],
    role: "المؤسس ومصمم الويب",
    portraitLabel: "استوديو ويب مستقل",
    location: "استوديو عن بُعد · إثيوبيا · نعمل حول العالم",
  },
  contact: {
    eyebrow: "ابدأ مشروعاً",
    titleTop: "لنصنع شيئاً",
    titleEm: "يستحق التذكر.",
    intro: "أخبرنا قليلاً عن عملك وما تحتاجه. نرد على كل استفسار جاد خلال يوم عمل واحد.",
    whatsapp: "راسلنا على واتساب",
    telegram: "راسلنا على تيليجرام",
    availability: "نستقبل ثلاثة مشاريع للربع الأول من 2027",
    name: "اسمك",
    namePlaceholder: "الاسم الكامل",
    email: "البريد الإلكتروني",
    emailPlaceholder: "name@company.com",
    company: "اسم النشاط",
    companyPlaceholder: "الشركة أو المدرسة",
    budget: "نطاق الميزانية",
    budgetPlaceholder: "اختر نطاقاً",
    budgetOptions: ["أقل من 250 دولاراً", "250 – 400 دولار", "400 – 700 دولار", "700 – 1,000 دولار", "1,000 – 1,500 دولار", "أكثر من 1,500 دولار"],
    project: "ماذا تحتاج؟",
    projectPlaceholder: "اختر خدمة",
    projectOptions: ["موقع علامة", "صفحة هبوط", "إعادة تصميم", "عناية ونمو", "شيء آخر"],
    message: "نبذة عن المشروع",
    messagePlaceholder: "ماذا تبني، وماذا يجب أن يحققه الموقع؟",
    submit: "أرسل الاستفسار",
    sending: "جارٍ الإرسال...",
    smallPrint: "بإرسال هذا النموذج توافق على التواصل معك بخصوص استفسارك. لا رسائل إخبارية ولا مشاركة لبياناتك.",
    error: "تعذر إرسال رسالتك الآن. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة عبر البريد الإلكتروني.",
    emailDirect: "راسلنا مباشرة عبر البريد الإلكتروني",
    success: "شكراً لك. وصلت رسالتك — وسنرد خلال يوم عمل واحد.",
  },
  footer: {
    statement: "مواقع سريعة وأنيقة للأعمال التي ترفض الذوبان في الزحام.",
    cta: "ابدأ مشروعاً",
    rights: "جميع الحقوق محفوظة.",
    credit: "صُمم وبُني بعناية.",
  },
  langNote: "اللغة",
};

const zh: Dictionary = {
  meta: {
    title: "网站开发与网页设计工作室 | 49 Digital",
    description: "49 Digital 是一家独立网页工作室，为全球有抱负的学校、诊所、酒店和专业机构设计快速、优雅的网站。",
  },
  nav: { work: "作品", services: "服务", process: "流程", studio: "工作室", contact: "联系", cta: "开始项目", menu: "菜单" },
  hero: {
    availability: "2027 年第一季度仅承接三个项目",
    locale: "独立工作室 · 服务全球",
    titleTop: "我们打造推动企业",
    titleEm: "前行的",
    titleBottom: "数字体验。",
    intro: "49 Digital 是一家独立网页工作室，服务有抱负的学校、诊所、酒店和专业机构。我们将清晰的策略、克制的设计与细致的工程结合在一起。",
    primary: "开始项目",
    secondary: "精选作品",
    scroll: "向下滚动",
  },
  marquee: ["策略", "设计", "开发", "关怀", "清晰", "工艺"],
  stats: [
    { value: "100%", label: "远程协作" },
    { value: "3–5", label: "周内上线" },
    { value: "1:1", label: "直接与设计师沟通" },
  ],
  work: {
    eyebrow: "精选作品",
    title: "用心完成的",
    titleEm: "作品。",
    note: "一组展示我们思考方式的概念项目。随着工作室成长，真实客户作品将替换这些案例。",
    concept: "概念项目",
    cta: "有一个值得被认真对待的项目？",
    ctaButton: "聊一聊",
    projects: [
      { index: "01", name: "Aurelia House", type: "精品酒店", year: "2026", summary: "为一家拥有十二间客房的旅馆打造的克制、以影像为核心的网站，让小体量物业也显得格外考究。", tags: ["艺术指导", "网页设计", "开发"] },
      { index: "02", name: "Northbridge School", type: "独立教育", year: "2026", summary: "以招生为核心的数字体验，帮助家长在几分钟内了解学校，并轻松开始申请。", tags: ["体验策略", "网页设计", "内容管理"] },
      { index: "03", name: "Meridian Clinic", type: "私立医疗", year: "2026", summary: "为多院区诊所打造的安静、易访问的数字门户，服务路径清晰，预约咨询顺畅。", tags: ["无障碍", "网页设计", "开发"] },
    ],
  },
  services: {
    eyebrow: "我们的服务",
    titleTop: "四种方式，助你",
    titleBottom: "持续前行。",
    lede: "每一次合作都直接、专注，并围绕你的业务展开，而不是套用模板。",
    items: [
      { number: "01", title: "品牌网站", description: "为企业打造完整的数字家园。策略、内容方向、设计与开发，旨在赢得信任并将访客转化为咨询。", items: ["最多 8 个页面", "定制设计系统", "支持内容管理", "SEO 基础"] },
      { number: "02", title: "落地页", description: "一个页面，一个明确行动。适合新服务、市场活动，或需要更锐利第一印象但不必全面重建的业务。", items: ["转化导向结构", "内容指导", "快速静态构建", "分析设置"] },
      { number: "03", title: "网站重设计", description: "保留有效部分，重建失效部分。我们提升清晰度、速度、移动体验和每一个客户触点的质量。", items: ["体验审计", "视觉重设计", "性能修复", "迁移支持"] },
      { number: "04", title: "维护与增长", description: "上线后的安静伙伴。内容更新、小幅改进、监控，以及每月对实际效果的复盘。", items: ["每月更新", "运行监控", "性能检查", "优先支持"] },
    ],
  },
  process: {
    eyebrow: "工作流程",
    titleTop: "从容、清晰",
    titleEm: "且精心制作。",
    lede: "简单的四步流程，让你始终了解进展并参与其中，没有无休止的会议。",
    steps: [
      { number: "01", title: "探索", text: "我们从一次专注的对话开始，了解你的业务、客户，以及网站必须实现的目标。没有假设，没有通用简报。" },
      { number: "02", title: "方向", text: "你会收到清晰的创意方向：页面结构、视觉语言和我们要讲述的故事。确认之后才开始构建。" },
      { number: "03", title: "设计", text: "每个屏幕都为清晰与信任而设计。你在真实设备上查看完整语境中的作品，并有充分空间进行深思熟虑的修改。" },
      { number: "04", title: "构建与上线", text: "网站的开发兼顾性能、无障碍和搜索。我们测试、优化，并交付一个你真正能使用的系统。" },
    ],
    note: "大多数项目从首次沟通到上线需要三到五周。你始终知道正在发生什么、下一步是什么，以及需要你配合什么。",
  },
  about: {
    eyebrow: "工作室",
    titleTop: "刻意保持小。",
    titleEm: "认真对待工艺。",
    body: [
      "49 Digital 是一家独立工作室，建立在简单的信念上：小企业也值得拥有与大十倍公司同样的关怀、清晰与品质。",
      "我们与全球客户远程合作，让过程保持直接。没有客户经理，没有层层转交，没有被稀释的愿景。你直接与设计和构建网站的人沟通。",
      "49 这个名称提醒我们：最令人难忘的作品，很少沿着预期的道路出现。它也代表我们决心服务的国家数量——一次一个用心完成的项目。",
    ],
    role: "创始人兼网页设计师",
    portraitLabel: "独立网页工作室",
    location: "远程工作室 · 埃塞俄比亚 · 服务全球",
  },
  contact: {
    eyebrow: "开始项目",
    titleTop: "一起创造值得",
    titleEm: "被记住的作品。",
    intro: "告诉我们一些关于你的业务和需求的信息。我们会在一个工作日内回复每一份认真咨询。",
    whatsapp: "通过 WhatsApp 联系",
    telegram: "通过 Telegram 联系",
    availability: "2027 年第一季度仅承接三个项目",
    name: "你的姓名",
    namePlaceholder: "张明",
    email: "电子邮箱",
    emailPlaceholder: "name@company.com",
    company: "企业名称",
    companyPlaceholder: "公司或学校",
    budget: "预算范围",
    budgetPlaceholder: "选择范围",
    budgetOptions: ["250 美元以下", "250 – 400 美元", "400 – 700 美元", "700 – 1,000 美元", "1,000 – 1,500 美元", "1,500 美元以上"],
    project: "你需要什么？",
    projectPlaceholder: "选择服务",
    projectOptions: ["品牌网站", "落地页", "网站重设计", "维护与增长", "其他"],
    message: "项目简介",
    messagePlaceholder: "你在构建什么？网站应该实现什么目标？",
    submit: "发送咨询",
    sending: "发送中...",
    smallPrint: "提交此表单即表示你同意我们就咨询事宜与你联系。不发新闻邮件，不共享你的信息。",
    error: "暂时无法发送您的信息。请重试或直接给我们发送电子邮件。",
    emailDirect: "直接发送邮件",
    success: "谢谢。你的信息已送达，我们会在一个工作日内回复。",
  },
  footer: {
    statement: "为拒绝平庸的企业打造快速、优雅的网站。",
    cta: "开始项目",
    rights: "版权所有。",
    credit: "用心设计与构建。",
  },
  langNote: "语言",
};

const ja: Dictionary = {
  meta: {
    title: "ウェブサイト制作・Web制作スタジオ | 49 Digital",
    description: "49 Digital は、世界中の意欲的な学校、クリニック、ホテル、専門企業のために、高速で美しいウェブサイトを制作する独立系ウェブスタジオです。",
  },
  nav: { work: "実績", services: "サービス", process: "プロセス", studio: "スタジオ", contact: "お問い合わせ", cta: "プロジェクトを始める", menu: "メニュー" },
  hero: {
    availability: "2027年第1四半期は3件のみ受付",
    locale: "独立系スタジオ · 世界中と協働",
    titleTop: "ビジネスを前へ進める",
    titleEm: "デジタル体験",
    titleBottom: "をつくります。",
    intro: "49 Digital は、意欲的な学校、クリニック、ホテル、専門企業のための独立系ウェブスタジオです。鋭い戦略、抑制の効いたデザイン、丁寧なエンジニアリングを組み合わせています。",
    primary: "プロジェクトを始める",
    secondary: "実績を見る",
    scroll: "スクロール",
  },
  marquee: ["戦略", "デザイン", "開発", "ケア", "明快さ", "工芸"],
  stats: [
    { value: "100%", label: "リモートでの協働" },
    { value: "3–5", label: "週間で公開" },
    { value: "1:1", label: "デザイナーと直接" },
  ],
  work: {
    eyebrow: "選んだ実績",
    title: "意図をもって",
    titleEm: "つくる。",
    note: "私たちの考え方を示すコンセプトプロジェクトの一部です。スタジオの成長に合わせ、実際のクライアント作品に置き換わります。",
    concept: "コンセプト",
    cta: "このレベルの丁寧さにふさわしいプロジェクトがありますか？",
    ctaButton: "話しましょう",
    projects: [
      { index: "01", name: "Aurelia House", type: "ブティックホスピタリティ", year: "2026", summary: "12室のゲストハウスのための、抑制の効いた写真主導のウェブサイト。小さな宿泊施設に、確かな品格を感じさせます。", tags: ["アートディレクション", "ウェブデザイン", "開発"] },
      { index: "02", name: "Northbridge School", type: "独立系教育", year: "2026", summary: "保護者が数分で学校を理解し、迷わず出願を始められる、入学に焦点を当てた体験。", tags: ["UX戦略", "ウェブデザイン", "CMS"] },
      { index: "03", name: "Meridian Clinic", type: "民間医療", year: "2026", summary: "複数拠点のクリニックのための、静かでアクセシブルなデジタル入口。明確なサービス導線と簡単な予約問い合わせを実現。", tags: ["アクセシビリティ", "ウェブデザイン", "開発"] },
    ],
  },
  services: {
    eyebrow: "私たちの仕事",
    titleTop: "前へ進むための",
    titleBottom: "4つの方法。",
    lede: "すべての仕事は直接的に、焦点を絞り、テンプレートではなくあなたのビジネスを中心に組み立てます。",
    items: [
      { number: "01", title: "ブランドサイト", description: "ビジネスの完全なデジタル拠点。戦略、コピーの方向性、デザイン、開発を一体で行い、信頼を築き、訪問者を問い合わせへ導きます。", items: ["最大8ページ", "カスタムデザインシステム", "CMS対応", "SEOの基盤"] },
      { number: "02", title: "ランディングページ", description: "1ページ、1つの明確な行動。新しいサービス、キャンペーン、全面的な作り直しなしで印象を強めたいビジネスに最適です。", items: ["コンバージョン重視の構成", "コピー指導", "高速な静的構築", "分析設定"] },
      { number: "03", title: "ウェブサイト刷新", description: "機能する部分は残し、そうでない部分を作り直します。明快さ、速度、モバイル体験、すべての接点の品質を高めます。", items: ["体験監査", "ビジュアル刷新", "パフォーマンス改善", "移行サポート"] },
      { number: "04", title: "ケアと成長", description: "公開後の静かなパートナーシップ。コンテンツ更新、小さな改善、監視、そして実際に機能していることの月次レビュー。", items: ["月次更新", "稼働監視", "パフォーマンス確認", "優先サポート"] },
    ],
  },
  process: {
    eyebrow: "プロセス",
    titleTop: "静かで、明快で、",
    titleEm: "丁寧につくる。",
    lede: "あなたが常に状況を把握し、関われるように設計された4つのステップ。終わらない会議はありません。",
    steps: [
      { number: "01", title: "発見", text: "ビジネス、顧客、ウェブサイトが果たすべき目的について、焦点を絞った対話から始めます。思い込みも、一般的な要件定義もありません。" },
      { number: "02", title: "方向性", text: "ページ構成、視覚言語、伝えるストーリーという明確なクリエイティブの方向性を受け取ります。1ページも作る前に合意します。" },
      { number: "03", title: "デザイン", text: "すべての画面は明快さと信頼のために設計されます。実機と実際の文脈で確認でき、思慮深い修正の余地があります。" },
      { number: "04", title: "構築と公開", text: "パフォーマンス、アクセシビリティ、検索を考慮して開発します。テストし、磨き、実際に使える仕組みとして引き渡します。" },
    ],
    note: "ほとんどのプロジェクトは最初の会話から公開まで3〜5週間です。何が起きているか、次は何か、あなたに何が必要かを常に把握できます。",
  },
  about: {
    eyebrow: "スタジオ",
    titleTop: "小さくあること。",
    titleEm: "工芸に真剣であること。",
    body: [
      "49 Digital は、小さなビジネスにも10倍の規模の企業と同じ care、明快さ、品質がふさわしいという信念から生まれた独立系スタジオです。",
      "世界中のクライアントとリモートで働き、プロセスを直接的に保ちます。アカウントマネージャーも、たらい回しも、薄められたビジョンもありません。あなたはサイトを設計し構築する本人と話します。",
      "49という名前は、最も記憶に残る仕事は期待された道筋をたどらないという静かな reminder です。また、一度にひとつの丁寧なプロジェクトずつ、サービスを届けると決めた国の数でもあります。",
    ],
    role: "創設者・ウェブデザイナー",
    portraitLabel: "独立系ウェブスタジオ",
    location: "リモートスタジオ · エチオピア · 世界中と協働",
  },
  contact: {
    eyebrow: "プロジェクトを始める",
    titleTop: "記憶に残るものを",
    titleEm: "一緒につくる。",
    intro: "ビジネスと必要なことについて少し教えてください。真剣なお問い合わせには1営業日以内に返信します。",
    whatsapp: "WhatsAppで連絡",
    telegram: "Telegramで連絡",
    availability: "2027年第1四半期は3件のみ受付",
    name: "お名前",
    namePlaceholder: "山田 花子",
    email: "メールアドレス",
    emailPlaceholder: "name@company.com",
    company: "会社名",
    companyPlaceholder: "会社または学校",
    budget: "予算範囲",
    budgetPlaceholder: "範囲を選択",
    budgetOptions: ["250ドル未満", "250〜400ドル", "400〜700ドル", "700〜1,000ドル", "1,000〜1,500ドル", "1,500ドル以上"],
    project: "必要なもの",
    projectPlaceholder: "サービスを選択",
    projectOptions: ["ブランドサイト", "ランディングページ", "ウェブサイト刷新", "ケアと成長", "その他"],
    message: "プロジェクトについて",
    messagePlaceholder: "何を作り、ウェブサイトで何を実現したいですか？",
    submit: "問い合わせを送る",
    sending: "送信中...",
    smallPrint: "送信により、お問い合わせについて連絡することに同意したものとみなされます。ニュースレターは送らず、情報を共有しません。",
    error: "現在メッセージを送信できませんでした。もう一度お試しいただくか、メールで直接ご連絡ください。",
    emailDirect: "メールで直接問い合わせる",
    success: "ありがとうございます。メッセージが届きました。1営業日以内に返信します。",
  },
  footer: {
    statement: "埋もれることを拒むビジネスのための、高速で美しいウェブサイト。",
    cta: "プロジェクトを始める",
    rights: "全著作権所有。",
    credit: "丁寧にデザインし、構築しました。",
  },
  langNote: "言語",
};

const de: Dictionary = {
  meta: {
    title: "Webentwickler & Webdesign-Studio | 49 Digital",
    description: "49 Digital ist ein unabhängiges Webstudio für schnelle, elegante Websites – für ambitionierte Schulen, Kliniken, Hotels und Dienstleister weltweit.",
  },
  nav: { work: "Arbeiten", services: "Leistungen", process: "Ablauf", studio: "Studio", contact: "Kontakt", cta: "Projekt starten", menu: "Menü" },
  hero: {
    availability: "Wir nehmen drei Projekte für das 1. Quartal 2027 an",
    locale: "Unabhängiges Studio · Weltweit",
    titleTop: "Wir gestalten digitale",
    titleEm: "Erlebnisse,",
    titleBottom: "die Unternehmen voranbringen.",
    intro: "49 Digital ist ein unabhängiges Webstudio für ambitionierte Schulen, Kliniken, Hotels und Dienstleister. Wir verbinden klare Strategie, zurückhaltendes Design und sorgfältige Entwicklung.",
    primary: "Projekt starten",
    secondary: "Ausgewählte Arbeiten",
    scroll: "Scrollen",
  },
  marquee: ["Strategie", "Design", "Entwicklung", "Betreuung", "Klarheit", "Handwerk"],
  stats: [
    { value: "100 %", label: "Zusammenarbeit remote" },
    { value: "3–5", label: "Wochen bis zum Launch" },
    { value: "1:1", label: "Direkt mit dem Designer" },
  ],
  work: {
    eyebrow: "Ausgewählte Arbeiten",
    title: "Arbeiten mit",
    titleEm: "Absicht.",
    note: "Eine kleine Auswahl an Konzeptprojekten, die zeigt, wie wir denken. Mit dem Wachstum des Studios ersetzen echte Kundenprojekte diese Beispiele.",
    concept: "Konzept",
    cta: "Haben Sie ein Projekt, das diese Sorgfalt verdient?",
    ctaButton: "Sprechen wir",
    projects: [
      {
        index: "01",
        name: "Aurelia House",
        type: "Boutique-Hotellerie",
        year: "2026",
        summary: "Eine zurückhaltende, bildstarke Website für ein Gästehaus mit zwölf Zimmern. Sie lässt ein kleines Haus unverkennbar durchdacht wirken.",
        tags: ["Art Direction", "Webdesign", "Entwicklung"],
      },
      {
        index: "02",
        name: "Northbridge School",
        type: "Private Bildung",
        year: "2026",
        summary: "Ein auf Anmeldungen ausgerichtetes Erlebnis, das Eltern in wenigen Minuten die Schule verstehen lässt und die Bewerbung ohne Hürden ermöglicht.",
        tags: ["UX-Strategie", "Webdesign", "CMS"],
      },
      {
        index: "03",
        name: "Meridian Clinic",
        type: "Private Gesundheitsversorgung",
        year: "2026",
        summary: "Ein ruhiger, barrierefreier digitaler Empfang für eine Klinik mit mehreren Standorten, mit klaren Leistungswegen und müheloser Terminanfrage.",
        tags: ["Barrierefreiheit", "Webdesign", "Entwicklung"],
      },
    ],
  },
  services: {
    eyebrow: "Was wir tun",
    titleTop: "Vier Wege, wie wir Sie",
    titleBottom: "voranbringen.",
    lede: "Jede Zusammenarbeit ist direkt, fokussiert und auf Ihr Unternehmen zugeschnitten – keine Vorlage.",
    items: [
      {
        number: "01",
        title: "Unternehmenswebsites",
        description: "Ein vollständiges digitales Zuhause für Ihr Unternehmen. Strategie, Textkonzept, Design und Entwicklung – gebaut, um Vertrauen zu schaffen und Besucher zu Anfragen zu machen.",
        items: ["Bis zu 8 Seiten", "Individuelles Designsystem", "CMS-fähiger Aufbau", "SEO-Grundlagen"],
      },
      {
        number: "02",
        title: "Landingpages",
        description: "Eine Seite, eine klare Handlung. Ideal für ein neues Angebot, eine Kampagne oder einen schärferen ersten Eindruck ohne kompletten Neubau.",
        items: ["Konversionsorientierte Struktur", "Textberatung", "Schneller statischer Aufbau", "Analytics-Einrichtung"],
      },
      {
        number: "03",
        title: "Website-Relaunch",
        description: "Behalten, was funktioniert, und neu bauen, was nicht. Wir verbessern Klarheit, Geschwindigkeit, mobile Nutzung und jeden Kontaktpunkt mit Ihren Kunden.",
        items: ["Nutzungs-Audit", "Visueller Relaunch", "Performance-Optimierung", "Unterstützung beim Umzug"],
      },
      {
        number: "04",
        title: "Betreuung & Wachstum",
        description: "Eine ruhige Partnerschaft nach dem Launch. Inhaltspflege, kleine Verbesserungen, Monitoring und ein monatlicher Blick darauf, was wirklich wirkt.",
        items: ["Monatliche Updates", "Verfügbarkeits-Monitoring", "Performance-Checks", "Priorisierter Support"],
      },
    ],
  },
  process: {
    eyebrow: "Der Ablauf",
    titleTop: "Ruhig, klar und",
    titleEm: "sorgfältig gemacht.",
    lede: "Ein einfacher Vier-Schritte-Ablauf, der Sie informiert und eingebunden hält – ohne endlose Meetings.",
    steps: [
      { number: "01", title: "Entdecken", text: "Wir beginnen mit einem fokussierten Gespräch über Ihr Unternehmen, Ihre Kunden und das Ziel der Website. Keine Annahmen, kein Standard-Briefing." },
      { number: "02", title: "Richtung", text: "Sie erhalten eine klare kreative Richtung: Seitenstruktur, visuelle Sprache und die Geschichte, die wir erzählen. Wir einigen uns, bevor eine Seite entsteht." },
      { number: "03", title: "Design", text: "Jeder Screen ist auf Klarheit und Vertrauen gestaltet. Sie prüfen die Arbeit im Kontext, auf echten Geräten, mit Raum für durchdachte Änderungen." },
      { number: "04", title: "Bauen & Launch", text: "Die Seite wird mit Blick auf Performance, Barrierefreiheit und Suchmaschinen entwickelt. Wir testen, verfeinern und übergeben ein System, das Sie wirklich nutzen können." },
    ],
    note: "Die meisten Projekte dauern drei bis fünf Wochen vom ersten Gespräch bis zum Launch. Sie wissen immer, was passiert, was als Nächstes kommt und was von Ihnen erwartet wird.",
  },
  about: {
    eyebrow: "Das Studio",
    titleTop: "Klein mit Absicht.",
    titleEm: "Ernsthaft im Handwerk.",
    body: [
      "49 Digital ist ein unabhängiges Studio mit einer einfachen Überzeugung: Auch ein kleines Unternehmen verdient dieselbe Sorgfalt, Klarheit und Qualität wie ein zehnmal größeres.",
      "Wir arbeiten remote mit Kunden auf der ganzen Welt und halten den Ablauf direkt. Keine Account-Manager, keine Übergaben, keine verwässerte Vision. Sie sprechen mit der Person, die Ihre Website gestaltet und baut.",
      "Der Name 49 erinnert still daran, dass die einprägsamste Arbeit selten dem erwarteten Weg folgt. Er steht auch für die Zahl der Länder, die wir erreichen wollen – ein durchdachtes Projekt nach dem anderen.",
    ],
    role: "Gründer & Webdesigner",
    portraitLabel: "Unabhängiges Webstudio",
    location: "Remote-Studio · Äthiopien · Weltweit tätig",
  },
  contact: {
    eyebrow: "Projekt starten",
    titleTop: "Lassen Sie uns etwas schaffen,",
    titleEm: "woran man sich erinnert.",
    intro: "Erzählen Sie uns kurz von Ihrem Unternehmen und Ihrem Bedarf. Wir antworten auf jede ernsthafte Anfrage innerhalb eines Werktages.",
    whatsapp: "Nachricht per WhatsApp",
    telegram: "Nachricht per Telegram",
    availability: "Wir nehmen drei Projekte für das 1. Quartal 2027 an",
    name: "Ihr Name",
    namePlaceholder: "Erika Mustermann",
    email: "E-Mail-Adresse",
    emailPlaceholder: "erika@firma.de",
    company: "Name des Unternehmens",
    companyPlaceholder: "Firma oder Schule",
    budget: "Budgetrahmen",
    budgetPlaceholder: "Rahmen wählen",
    budgetOptions: ["Unter 250 $", "250 – 400 $", "400 – 700 $", "700 – 1.000 $", "1.000 – 1.500 $", "Über 1.500 $"],
    project: "Was brauchen Sie?",
    projectPlaceholder: "Leistung wählen",
    projectOptions: ["Unternehmenswebsite", "Landingpage", "Website-Relaunch", "Betreuung & Wachstum", "Etwas anderes"],
    message: "Kurz zum Projekt",
    messagePlaceholder: "Was bauen Sie, und was soll die Website erreichen?",
    submit: "Anfrage senden",
    sending: "Wird gesendet ...",
    smallPrint: "Mit dem Absenden stimmen Sie zu, dass wir Sie zu Ihrer Anfrage kontaktieren. Kein Newsletter, keine Weitergabe Ihrer Daten.",
    error: "Ihre Nachricht konnte gerade nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.",
    emailDirect: "Direkt per E-Mail schreiben",
    success: "Vielen Dank. Ihre Nachricht ist angekommen – wir antworten innerhalb eines Werktages.",
  },
  footer: {
    statement: "Schnelle, elegante Websites für Unternehmen, die nicht untergehen wollen.",
    cta: "Projekt starten",
    rights: "Alle Rechte vorbehalten.",
    credit: "Mit Sorgfalt gestaltet und gebaut.",
  },
  langNote: "Sprache",
};

export const dictionaries: Record<Locale, Dictionary> = { en, de, ar, zh, ja };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[(locales.includes(locale as Locale) ? locale : "en") as Locale];
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
