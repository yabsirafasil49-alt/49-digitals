import type { Locale } from "./i18n";

export const industrySlugs = ["schools", "clinics", "hotels"] as const;
export type IndustrySlug = (typeof industrySlugs)[number];

export type Industry = {
  /** Short link text used in the footer. */
  nav: string;
  /** <title> */
  title: string;
  /** meta description */
  description: string;
  h1: string;
  intro: string;
  points: readonly { title: string; text: string }[];
  faq: readonly { q: string; a: string }[];
  /** Label for the "all services" back link. */
  back: string;
};

export function isIndustrySlug(value: string): value is IndustrySlug {
  return (industrySlugs as readonly string[]).includes(value);
}

const en: Record<IndustrySlug, Industry> = {
  schools: {
    nav: "Website design for schools",
    title: "Website Design for Schools | 49 Digital",
    description: "Admissions-focused school website design and development: clear information for parents, simple enquiry forms, fast and accessible on any phone.",
    h1: "Website design for schools that parents trust",
    intro: "Parents decide quickly. We design and build school websites that explain who you are, show what daily life is like, and make the first enquiry easy.",
    points: [
      { title: "Admissions-first structure", text: "Parents find fees, term dates and how to apply without searching." },
      { title: "Easy content updates", text: "Staff can publish news and calendar changes without a developer." },
      { title: "Fast and accessible", text: "Built to load quickly on mobile data and to work for every visitor." },
    ],
    faq: [
      { q: "How long does a school website take?", a: "Most projects take three to five weeks from first conversation to launch, depending on the number of pages and how quickly the content is ready." },
      { q: "Can staff update the website themselves?", a: "Yes. We can build the site so news, events and key pages are editable without writing code." },
    ],
    back: "All services",
  },
  clinics: {
    nav: "Website design for clinics",
    title: "Website Design for Clinics | 49 Digital",
    description: "Calm, accessible website design and development for clinics and private healthcare: clear service pages, multiple locations, simple appointment enquiries.",
    h1: "Website design for clinics patients find easy to use",
    intro: "Patients want to know what you treat, where you are and how to get in touch. We build clear, calm clinic websites that answer those questions quickly.",
    points: [
      { title: "Clear service pathways", text: "Patients see what you treat, where, and how to ask for an appointment." },
      { title: "Calm, accessible design", text: "Readable text, strong contrast and keyboard-friendly navigation." },
      { title: "Simple appointment enquiries", text: "A short form that reaches your inbox without collecting unnecessary data." },
    ],
    faq: [
      { q: "Do you build booking systems?", a: "We build clear enquiry and appointment-request forms. If your clinic already uses booking software, we can link to it from the site." },
      { q: "Can one website cover several locations?", a: "Yes. Each location can have its own page with address, opening hours and services." },
    ],
    back: "All services",
  },
  hotels: {
    nav: "Website design for hotels",
    title: "Website Design for Hotels & Guest Houses | 49 Digital",
    description: "Image-led website design and development for boutique hotels and guest houses: direct enquiries, fast pages and multilingual-ready builds.",
    h1: "Website design for hotels and guest houses",
    intro: "A small property can feel unmistakably considered. We build image-led hotel websites that tell your story and bring guests to you directly.",
    points: [
      { title: "Image-led storytelling", text: "Rooms, setting and atmosphere presented with restraint and clarity." },
      { title: "Direct enquiries", text: "A clear path from the first visit to a message in your inbox." },
      { title: "Multilingual-ready", text: "Language versions with correct search tags so guests find the right one." },
    ],
    faq: [
      { q: "Can the website support several languages?", a: "Yes. We build separate language versions with the right search tags, so each guest finds the version they can read." },
      { q: "Can you connect an existing booking engine?", a: "Where your property already uses one, we can link or embed it so guests can book directly." },
    ],
    back: "All services",
  },
};

const de: Record<IndustrySlug, Industry> = {
  schools: {
    nav: "Webdesign für Schulen",
    title: "Webdesign für Schulen | 49 Digital",
    description: "Webdesign und Webentwicklung für Schulen mit Fokus auf Anmeldungen: klare Informationen für Eltern, einfache Anfrageformulare, schnell und barrierefrei auf jedem Smartphone.",
    h1: "Webdesign für Schulen, dem Eltern vertrauen",
    intro: "Eltern entscheiden schnell. Wir gestalten und entwickeln Schulwebsites, die erklären, wer Sie sind, den Schulalltag zeigen und die erste Anfrage leicht machen.",
    points: [
      { title: "Anmeldung im Mittelpunkt", text: "Eltern finden Gebühren, Termine und den Bewerbungsweg ohne langes Suchen." },
      { title: "Einfache Inhaltspflege", text: "Mitarbeitende können Neuigkeiten und Termine ohne Entwickler veröffentlichen." },
      { title: "Schnell und barrierefrei", text: "Auch mit mobilen Daten schnell geladen und für alle Besucher nutzbar." },
    ],
    faq: [
      { q: "Wie lange dauert eine Schulwebsite?", a: "Die meisten Projekte dauern drei bis fünf Wochen vom ersten Gespräch bis zum Launch, je nach Seitenzahl und Bereitstellung der Inhalte." },
      { q: "Kann das Personal die Website selbst pflegen?", a: "Ja. Wir bauen die Seite so, dass Neuigkeiten, Termine und wichtige Seiten ohne Programmierkenntnisse bearbeitet werden können." },
    ],
    back: "Alle Leistungen",
  },
  clinics: {
    nav: "Webdesign für Kliniken",
    title: "Webdesign für Kliniken und Praxen | 49 Digital",
    description: "Ruhiges, barrierefreies Webdesign und Webentwicklung für Kliniken und Praxen: klare Leistungsseiten, mehrere Standorte, einfache Terminanfragen.",
    h1: "Webdesign für Kliniken, das Patienten leicht verstehen",
    intro: "Patienten möchten wissen, was Sie behandeln, wo Sie sind und wie sie Kontakt aufnehmen. Wir bauen klare, ruhige Klinikwebsites, die diese Fragen schnell beantworten.",
    points: [
      { title: "Klare Leistungswege", text: "Patienten sehen, was Sie behandeln, wo, und wie sie einen Termin anfragen." },
      { title: "Ruhig und barrierefrei", text: "Gut lesbare Texte, starke Kontraste und Navigation per Tastatur." },
      { title: "Einfache Terminanfragen", text: "Ein kurzes Formular, das in Ihrem Postfach ankommt, ohne unnötige Daten zu erfassen." },
    ],
    faq: [
      { q: "Bauen Sie Buchungssysteme?", a: "Wir bauen klare Anfrage- und Terminformulare. Nutzt Ihre Praxis bereits eine Buchungssoftware, können wir von der Website darauf verlinken." },
      { q: "Kann eine Website mehrere Standorte abdecken?", a: "Ja. Jeder Standort kann eine eigene Seite mit Adresse, Öffnungszeiten und Leistungen erhalten." },
    ],
    back: "Alle Leistungen",
  },
  hotels: {
    nav: "Webdesign für Hotels",
    title: "Webdesign für Hotels und Pensionen | 49 Digital",
    description: "Bildstarkes Webdesign und Webentwicklung für Boutique-Hotels und Gästehäuser: direkte Anfragen, schnelle Seiten und mehrsprachige Umsetzung.",
    h1: "Webdesign für Hotels und Gästehäuser",
    intro: "Auch ein kleines Haus kann unverkennbar durchdacht wirken. Wir bauen bildstarke Hotelwebsites, die Ihre Geschichte erzählen und Gäste direkt zu Ihnen führen.",
    points: [
      { title: "Bildstarkes Erzählen", text: "Zimmer, Lage und Atmosphäre – zurückhaltend und klar präsentiert." },
      { title: "Direkte Anfragen", text: "Ein klarer Weg vom ersten Besuch bis zur Nachricht in Ihrem Postfach." },
      { title: "Mehrsprachig vorbereitet", text: "Sprachversionen mit korrekten Suchmaschinen-Tags, damit Gäste die passende finden." },
    ],
    faq: [
      { q: "Kann die Website mehrere Sprachen unterstützen?", a: "Ja. Wir bauen getrennte Sprachversionen mit den richtigen Tags, damit jeder Gast die Version in seiner Sprache findet." },
      { q: "Können Sie eine bestehende Buchungsmaschine anbinden?", a: "Wenn Ihr Haus bereits eine nutzt, können wir sie verlinken oder einbetten, damit Gäste direkt buchen können." },
    ],
    back: "Alle Leistungen",
  },
};

const ar: Record<IndustrySlug, Industry> = {
  schools: {
    nav: "تصميم مواقع المدارس",
    title: "تصميم مواقع المدارس | 49 ديجيتال",
    description: "تصميم وتطوير مواقع المدارس مع التركيز على التسجيل: معلومات واضحة لأولياء الأمور ونماذج استفسار بسيطة وسرعة وسهولة على أي هاتف.",
    h1: "تصميم موقع مدرسة يثق به أولياء الأمور",
    intro: "يقرر أولياء الأمور بسرعة. نصمم ونبني مواقع مدارس تشرح من أنتم وتُظهر الحياة اليومية وتجعل أول استفسار سهلاً.",
    points: [
      { title: "التسجيل أولاً", text: "يجد أولياء الأمور الرسوم والمواعيد وطريقة التقديم دون بحث طويل." },
      { title: "تحديث سهل للمحتوى", text: "يستطيع الموظفون نشر الأخبار وتغيير المواعيد دون مطوّر." },
      { title: "سريع وسهل الوصول", text: "يُحمَّل بسرعة على بيانات الجوال ويناسب جميع الزوار." },
    ],
    faq: [
      { q: "كم يستغرق بناء موقع مدرسة؟", a: "تستغرق معظم المشاريع من ثلاثة إلى خمسة أسابيع منذ أول محادثة حتى الإطلاق، بحسب عدد الصفحات وسرعة تجهيز المحتوى." },
      { q: "هل يستطيع الموظفون تحديث الموقع بأنفسهم؟", a: "نعم. يمكننا بناء الموقع بحيث تُعدَّل الأخبار والفعاليات والصفحات الأساسية دون كتابة شيفرة." },
    ],
    back: "كل الخدمات",
  },
  clinics: {
    nav: "تصميم مواقع العيادات",
    title: "تصميم مواقع العيادات | 49 ديجيتال",
    description: "تصميم وتطوير مواقع هادئة وسهلة الوصول للعيادات والرعاية الصحية الخاصة: صفحات خدمات واضحة وفروع متعددة وطلبات مواعيد بسيطة.",
    h1: "تصميم موقع عيادة يسهل على المرضى استخدامه",
    intro: "يريد المرضى معرفة ما تعالجونه وأين تقعون وكيف يتواصلون معكم. نبني مواقع عيادات واضحة وهادئة تجيب عن ذلك بسرعة.",
    points: [
      { title: "مسارات خدمة واضحة", text: "يرى المريض ما تعالجونه وأين وكيف يطلب موعداً." },
      { title: "تصميم هادئ وسهل الوصول", text: "نص مقروء وتباين قوي وتنقل مناسب للوحة المفاتيح." },
      { title: "طلبات مواعيد بسيطة", text: "نموذج قصير يصل إلى بريدكم دون جمع بيانات غير ضرورية." },
    ],
    faq: [
      { q: "هل تبنون أنظمة حجز؟", a: "نبني نماذج استفسار وطلب موعد واضحة. وإذا كانت عيادتكم تستخدم برنامج حجز فيمكننا ربط الموقع به." },
      { q: "هل يمكن لموقع واحد تغطية عدة فروع؟", a: "نعم. يمكن لكل فرع صفحة خاصة بعنوانه وساعات عمله وخدماته." },
    ],
    back: "كل الخدمات",
  },
  hotels: {
    nav: "تصميم مواقع الفنادق",
    title: "تصميم مواقع الفنادق وبيوت الضيافة | 49 ديجيتال",
    description: "تصميم وتطوير مواقع تعتمد على الصور للفنادق الصغيرة وبيوت الضيافة: استفسارات مباشرة وصفحات سريعة وجاهزية لعدة لغات.",
    h1: "تصميم مواقع الفنادق وبيوت الضيافة",
    intro: "يمكن لمكان صغير أن يبدو مدروساً بوضوح. نبني مواقع فنادق تعتمد على الصور وتروي قصتكم وتجلب الضيوف إليكم مباشرة.",
    points: [
      { title: "سرد بصري", text: "الغرف والمكان والأجواء بعرض هادئ وواضح." },
      { title: "استفسارات مباشرة", text: "طريق واضح من الزيارة الأولى إلى رسالة في بريدكم." },
      { title: "جاهز لعدة لغات", text: "نسخ بلغات مختلفة بوسوم بحث صحيحة ليجد الضيف النسخة المناسبة." },
    ],
    faq: [
      { q: "هل يدعم الموقع عدة لغات؟", a: "نعم. نبني نسخاً منفصلة لكل لغة بوسوم بحث صحيحة ليجد كل ضيف النسخة التي يقرؤها." },
      { q: "هل يمكنكم ربط نظام حجز قائم؟", a: "إذا كان لدى منشأتكم نظام حجز فيمكننا ربطه أو تضمينه ليحجز الضيوف مباشرة." },
    ],
    back: "كل الخدمات",
  },
};

const zh: Record<IndustrySlug, Industry> = {
  schools: {
    nav: "学校网站设计",
    title: "学校网站设计 | 49 Digital",
    description: "以招生为核心的学校网站设计与开发：为家长提供清晰信息、简单的咨询表单，在任何手机上都快速易用。",
    h1: "让家长信任的学校网站设计",
    intro: "家长的决定很快。我们设计并开发学校网站，说明学校是什么样的、展示日常校园生活，并让第一次咨询变得简单。",
    points: [
      { title: "以招生为先的结构", text: "家长无需反复查找就能看到费用、学期日期和申请方式。" },
      { title: "轻松更新内容", text: "教职工无需开发人员即可发布新闻和日程变更。" },
      { title: "快速且易于使用", text: "在移动网络下也能快速加载，适合所有访客。" },
    ],
    faq: [
      { q: "做一个学校网站需要多久？", a: "大多数项目从首次沟通到上线需要三到五周，取决于页面数量和内容准备速度。" },
      { q: "学校员工可以自己更新网站吗？", a: "可以。我们可以让新闻、活动和重要页面无需编写代码即可编辑。" },
    ],
    back: "全部服务",
  },
  clinics: {
    nav: "诊所网站设计",
    title: "诊所网站设计 | 49 Digital",
    description: "为诊所和私立医疗机构提供平静、易访问的网站设计与开发：清晰的服务页面、多院区支持、简单的预约咨询。",
    h1: "让患者轻松使用的诊所网站设计",
    intro: "患者想知道你们治疗什么、在哪里、如何联系。我们打造清晰、平静的诊所网站，快速回答这些问题。",
    points: [
      { title: "清晰的服务路径", text: "患者能看到你们的诊疗范围、地点以及如何申请预约。" },
      { title: "平静且易访问的设计", text: "文字易读、对比度高、支持键盘导航。" },
      { title: "简单的预约咨询", text: "简短表单直达你们的邮箱，不收集不必要的数据。" },
    ],
    faq: [
      { q: "你们开发预约系统吗？", a: "我们制作清晰的咨询和预约申请表单。如果诊所已有预约软件，我们可以从网站链接过去。" },
      { q: "一个网站可以覆盖多个院区吗？", a: "可以。每个院区都可以有自己的页面，包含地址、营业时间和服务项目。" },
    ],
    back: "全部服务",
  },
  hotels: {
    nav: "酒店网站设计",
    title: "酒店与民宿网站设计 | 49 Digital",
    description: "为精品酒店和民宿提供以图像为主的网站设计与开发：直接咨询、快速页面、支持多语言。",
    h1: "酒店与民宿网站设计",
    intro: "小型住宿也可以显得格外用心。我们打造以图像为主的酒店网站，讲述你们的故事，并把客人直接带到你们面前。",
    points: [
      { title: "以图像讲故事", text: "以克制而清晰的方式呈现客房、环境与氛围。" },
      { title: "直接咨询", text: "从第一次访问到收件箱里的一条消息，路径清晰。" },
      { title: "支持多语言", text: "带有正确搜索标签的多语言版本，让客人找到合适的版本。" },
    ],
    faq: [
      { q: "网站可以支持多种语言吗？", a: "可以。我们制作带有正确搜索标签的独立语言版本，让每位客人找到自己能阅读的版本。" },
      { q: "可以对接现有的预订系统吗？", a: "如果你们已有预订系统，我们可以链接或嵌入，让客人直接预订。" },
    ],
    back: "全部服务",
  },
};

const ja: Record<IndustrySlug, Industry> = {
  schools: {
    nav: "学校のWebサイト制作",
    title: "学校のWebサイト制作 | 49 Digital",
    description: "入学案内を重視した学校のWebサイト制作・開発。保護者に分かりやすい情報、シンプルな問い合わせフォーム、スマートフォンでも高速で使いやすい設計。",
    h1: "保護者に信頼される学校Webサイトの制作",
    intro: "保護者の判断は早いものです。学校の姿や日々の様子を伝え、最初のお問い合わせを簡単にするWebサイトを設計・構築します。",
    points: [
      { title: "入学案内を最優先", text: "費用、学期日程、出願方法を探し回らずに見つけられます。" },
      { title: "簡単な更新", text: "職員が開発者なしでお知らせや日程変更を公開できます。" },
      { title: "高速でアクセシブル", text: "モバイル回線でも素早く表示され、すべての訪問者が使えます。" },
    ],
    faq: [
      { q: "学校サイトの制作にはどのくらいかかりますか？", a: "多くのプロジェクトは、最初の打ち合わせから公開まで3〜5週間です。ページ数やコンテンツの準備状況によります。" },
      { q: "職員が自分でサイトを更新できますか？", a: "はい。お知らせ、イベント、主要ページをコードを書かずに編集できるよう構築できます。" },
    ],
    back: "すべてのサービス",
  },
  clinics: {
    nav: "クリニックのWebサイト制作",
    title: "クリニックのWebサイト制作 | 49 Digital",
    description: "クリニックや民間医療機関向けの、落ち着いてアクセシブルなWebサイト制作・開発。分かりやすい診療案内、複数拠点、シンプルな予約問い合わせ。",
    h1: "患者さんが使いやすいクリニックWebサイトの制作",
    intro: "患者さんは、何を診てくれるのか、どこにあるのか、どう連絡するのかを知りたいものです。それらにすぐ答える、分かりやすく落ち着いたサイトを構築します。",
    points: [
      { title: "分かりやすい診療案内", text: "診療内容、場所、予約の問い合わせ方法がひと目で分かります。" },
      { title: "落ち着いたアクセシブルなデザイン", text: "読みやすい文字、十分なコントラスト、キーボード操作に配慮。" },
      { title: "シンプルな予約問い合わせ", text: "不要な情報を集めず、短いフォームから受信箱に届きます。" },
    ],
    faq: [
      { q: "予約システムも作れますか？", a: "分かりやすい問い合わせ・予約申込フォームを構築します。すでに予約ソフトをお使いの場合は、サイトからリンクできます。" },
      { q: "1つのサイトで複数拠点に対応できますか？", a: "はい。拠点ごとに住所、診療時間、サービスを載せた専用ページを作れます。" },
    ],
    back: "すべてのサービス",
  },
  hotels: {
    nav: "ホテルのWebサイト制作",
    title: "ホテル・ゲストハウスのWebサイト制作 | 49 Digital",
    description: "ブティックホテルやゲストハウス向けの、写真を活かしたWebサイト制作・開発。直接のお問い合わせ、高速なページ、多言語対応。",
    h1: "ホテル・ゲストハウスのWebサイト制作",
    intro: "小さな宿でも、細やかな配慮は伝わります。写真を活かして宿の物語を伝え、お客様を直接あなたのもとへ導くサイトを構築します。",
    points: [
      { title: "写真で語る", text: "客室、環境、雰囲気を控えめで分かりやすく見せます。" },
      { title: "直接のお問い合わせ", text: "初めての訪問から受信箱へのメッセージまで、道筋が明確です。" },
      { title: "多言語に対応", text: "適切な検索タグを備えた言語別ページで、お客様が合う言語版にたどり着けます。" },
    ],
    faq: [
      { q: "ウェブサイトは複数言語に対応できますか？", a: "はい。適切な検索タグを備えた言語別のページを構築し、お客様が読める言語版を見つけられるようにします。" },
      { q: "既存の予約エンジンと連携できますか？", a: "すでにお使いの場合は、リンクまたは埋め込みでお客様が直接予約できるようにします。" },
    ],
    back: "すべてのサービス",
  },
};

export const industries: Record<Locale, Record<IndustrySlug, Industry>> = { en, de, ar, zh, ja };
