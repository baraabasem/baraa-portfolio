const menu = document.getElementById("menu");
const navigation = document.getElementById("primary-navigation");
const currentYear = document.getElementById("current-year");
const projectGrid = document.getElementById("project-grid");
const projectStatus = document.getElementById("project-status");
const themeToggle = document.getElementById("theme-toggle");
const languageButtons = document.querySelectorAll("[data-language]");
const translations = {
  en: {
    pageTitle: "Baraa Abu Taima — Graphic Designer",
    metaDescription: "Baraa Abu Taima is a multidisciplinary graphic designer creating thoughtful visual identities and digital experiences.",
    skipLink: "Skip to content",
    mainNavigation: "Main navigation",
    brandHome: "Baraa Abu Taima, home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Home",
    work: "Work",
    about: "About",
    skills: "Skills",
    journey: "Journey",
    getInTouch: "Get in touch",
    language: "Language",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    heroRole: "Multidisciplinary graphic designer",
    heroTitleStart: "Designing visuals with",
    heroTitleAccent: "clarity",
    heroTitleEnd: "and character.",
    heroIntro: "I turn ideas into thoughtful visual identities and digital experiences—made to feel distinctive, work beautifully, and connect with people.",
    exploreWork: "Explore my work",
    creativeNote: "Creative thinking, carefully considered details.",
    heroArt: "Portrait of Baraa Abu Taima",
    designApproach: "Design approach",
    visualIdentity: "Visual identity",
    digitalDesign: "Digital design",
    creativeDirection: "Creative direction",
    printEditorial: "Print & editorial",
    selectedProjects: "Selected projects",
    workTitleStart: "Work that gives",
    workTitleAccent: "ideas a voice.",
    projectsDescription: "A selection of identity, digital, and print projects. New work will be added here.",
    projectLoading: "Loading selected projects…",
    projectNotConfigured: "Projects are being prepared. Please check back soon.",
    noProjects: "No projects are published yet. New work will appear here soon.",
    projectLoadError: "Projects could not be loaded right now. Please try again later.",
    projectPreview: "project preview",
    viewProject: "View project",
    source: "Source",
    aboutIllustration: "Illustration of a creative team working together",
    curiosity: "Curiosity",
    meetsCraft: "meets craft",
    aboutEyebrow: "A little about me",
    aboutTitleStart: "Good design starts with",
    aboutTitleAccent: "good questions.",
    aboutParagraphOne: "I’m Baraa, a multidisciplinary graphic designer who enjoys finding the story behind an idea and giving it a clear visual voice.",
    aboutParagraphTwo: "From brand identities to digital and print design, I care about the details that make a design feel considered, useful, and unmistakably itself.",
    projectMind: "Have a project in mind?",
    servicesEyebrow: "What I do",
    servicesTitleStart: "Creative work,",
    servicesTitleAccent: "made with intention.",
    servicesDescription: "A thoughtful mix of strategy and visual craft to help ideas find their shape.",
    brandArtCaption: "a visual identity",
    brandServiceTitle: "Brand identity",
    brandServiceDescription: "Distinctive visual foundations—from logo direction and color to a cohesive look and feel.",
    digitalServiceTitle: "Digital design",
    digitalServiceDescription: "Engaging social content and digital visuals that feel consistent, polished, and easy to recognize.",
    ideas: "Ideas",
    inPrint: "in print",
    printServiceTitle: "Print & editorial",
    printServiceDescription: "Clear, expressive layouts for print—designed to guide the eye and make every page count.",
    skillsEyebrow: "Skills & toolkit",
    skillsTitleStart: "A thoughtful blend of",
    skillsTitleAccent: "craft and curiosity.",
    skillsDescription: "From visual identity and layout to digital design, I bring each idea to life with care—and the right tools for the job.",
    designTools: "Design tools",
    journeyEyebrow: "How I work",
    journeyTitleStart: "A creative journey,",
    journeyTitleAccent: "step by step.",
    journeyDescription: "Every strong visual begins with listening and grows through thoughtful collaboration.",
    listenTitle: "Listen & discover",
    listenDescription: "We start with your idea, your audience, and what you want the work to achieve.",
    exploreTitle: "Explore directions",
    exploreDescription: "I gather inspiration and shape a clear creative direction that fits the brief.",
    refineTitle: "Design & refine",
    refineDescription: "We bring the direction to life, review the details, and refine the work together.",
    deliverTitle: "Deliver with care",
    deliverDescription: "You receive polished, ready-to-use design files and a cohesive final result.",
    contactEyebrow: "Let’s make something meaningful",
    contactTitleStart: "Have an idea?",
    contactTitleAccent: "Let’s talk.",
    contactDescription: "For creative projects, collaborations, or a friendly hello, message me on WhatsApp.",
    messageWhatsApp: "Message me on WhatsApp",
    downloadCV: "Download CV",
    footerSlogan: "Thoughtful design, made with care.",
    socialMedia: "Social media",
    whatsapp: "WhatsApp",
    email: "Email",
    instagram: "Instagram",
    facebook: "Facebook",
    youtube: "YouTube",
    behance: "Behance",
    linkedin: "LinkedIn",
    siteAdmin: "Site admin",
    copyright: "©",
    backToTop: "Back to top ↑"
  },
  ar: {
    pageTitle: "براء أبو تيمة — مصمم جرافيك",
    metaDescription: "براء أبو تيمة مصمم جرافيك متعدد التخصصات، يبتكر هويات بصرية وتجارب رقمية مدروسة.",
    skipLink: "انتقل إلى المحتوى",
    mainNavigation: "التنقل الرئيسي",
    brandHome: "براء أبو تيمة، الصفحة الرئيسية",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    home: "الرئيسية",
    work: "أعمالي",
    about: "نبذة عني",
    skills: "مهاراتي",
    journey: "رحلتي",
    getInTouch: "تواصل معي",
    language: "اللغة",
    switchToDark: "التبديل إلى الوضع الداكن",
    switchToLight: "التبديل إلى الوضع الفاتح",
    heroRole: "مصمم جرافيك متعدد التخصصات",
    heroTitleStart: "أصمّم تجارب بصرية تجمع بين",
    heroTitleAccent: "الوضوح",
    heroTitleEnd: "والطابع المميز.",
    heroIntro: "أحوّل الأفكار إلى هويات بصرية وتجارب رقمية مدروسة، تتميز بطابعها، وتعمل بانسيابية، وتتواصل مع الناس.",
    exploreWork: "استكشف أعمالي",
    creativeNote: "تفكير إبداعي وتفاصيل مدروسة بعناية.",
    heroArt: "صورة براء أبو تيمة",
    designApproach: "نهجي في التصميم",
    visualIdentity: "الهوية البصرية",
    digitalDesign: "التصميم الرقمي",
    creativeDirection: "التوجيه الإبداعي",
    printEditorial: "الطباعة والتحرير",
    selectedProjects: "مشاريع مختارة",
    workTitleStart: "أعمال تمنح",
    workTitleAccent: "الأفكار صوتًا.",
    projectsDescription: "مجموعة من مشاريع الهويات البصرية والتصميم الرقمي والمطبوعات. ستُضاف أعمال جديدة هنا.",
    projectLoading: "جارٍ تحميل المشاريع المختارة…",
    projectNotConfigured: "يجري تجهيز المشاريع. يرجى العودة قريبًا.",
    noProjects: "لا توجد مشاريع منشورة بعد. ستظهر الأعمال الجديدة هنا قريبًا.",
    projectLoadError: "تعذّر تحميل المشاريع الآن. يرجى المحاولة لاحقًا.",
    projectPreview: "معاينة المشروع",
    viewProject: "عرض المشروع",
    source: "المصدر",
    aboutIllustration: "رسم توضيحي لفريق إبداعي يعمل معًا",
    curiosity: "فضول",
    meetsCraft: "يلتقي بالإتقان",
    aboutEyebrow: "نبذة عني",
    aboutTitleStart: "التصميم الجيد يبدأ",
    aboutTitleAccent: "بأسئلة جيدة.",
    aboutParagraphOne: "أنا براء، مصمم جرافيك متعدد التخصصات، أستمتع باكتشاف القصة وراء كل فكرة ومنحها صوتًا بصريًا واضحًا.",
    aboutParagraphTwo: "من هويات العلامات التجارية إلى التصميم الرقمي والمطبوعات، أهتم بالتفاصيل التي تجعل التصميم مدروسًا وعمليًا ويعبّر عن هويته بوضوح.",
    projectMind: "هل لديك مشروع؟",
    servicesEyebrow: "ماذا أقدّم",
    servicesTitleStart: "عمل إبداعي،",
    servicesTitleAccent: "برؤية واضحة.",
    servicesDescription: "مزيج مدروس من الاستراتيجية والحرفة البصرية لمساعدة الأفكار على اتخاذ شكلها.",
    brandArtCaption: "هوية بصرية",
    brandServiceTitle: "هوية العلامة التجارية",
    brandServiceDescription: "أساس بصري مميز، من توجه الشعار والألوان إلى مظهر متناسق ومتكامل.",
    digitalServiceTitle: "التصميم الرقمي",
    digitalServiceDescription: "محتوى اجتماعي وتصاميم رقمية جذابة، متناسقة وأنيقة وسهلة التمييز.",
    ideas: "أفكار",
    inPrint: "مطبوعة",
    printServiceTitle: "الطباعة والتحرير",
    printServiceDescription: "تصاميم مطبوعة واضحة ومعبرة، توجّه العين وتجعل لكل صفحة أثرًا.",
    skillsEyebrow: "المهارات والأدوات",
    skillsTitleStart: "مزيج متوازن من",
    skillsTitleAccent: "الإتقان والفضول.",
    skillsDescription: "من الهوية البصرية والتنسيق إلى التصميم الرقمي، أُحوّل كل فكرة إلى واقع بعناية وباستخدام الأدوات المناسبة.",
    designTools: "أدوات التصميم",
    journeyEyebrow: "كيف أعمل",
    journeyTitleStart: "رحلة إبداعية،",
    journeyTitleAccent: "خطوة بخطوة.",
    journeyDescription: "كل عمل بصري قوي يبدأ بالإنصات وينمو بالتعاون المدروس.",
    listenTitle: "نستمع ونكتشف",
    listenDescription: "نبدأ بفكرتك وجمهورك وما تريد تحقيقه من العمل.",
    exploreTitle: "نستكشف التوجهات",
    exploreDescription: "أجمع الإلهام وأصوغ توجهًا إبداعيًا واضحًا يناسب متطلبات المشروع.",
    refineTitle: "نصمم ونطوّر",
    refineDescription: "نحوّل التوجه إلى تصميم، ونراجع التفاصيل، ونحسّن العمل معًا.",
    deliverTitle: "نسلّم بعناية",
    deliverDescription: "تستلم ملفات تصميم متقنة وجاهزة للاستخدام ونتيجة نهائية متكاملة.",
    contactEyebrow: "لنصنع شيئًا ذا معنى",
    contactTitleStart: "لديك فكرة؟",
    contactTitleAccent: "لنتحدث.",
    contactDescription: "للمشاريع الإبداعية أو التعاون أو حتى لإلقاء التحية، راسلني على واتساب.",
    messageWhatsApp: "راسلني على واتساب",
    downloadCV: "تحميل السيرة الذاتية",
    footerSlogan: "تصميم مدروس، يُنجز بعناية.",
    socialMedia: "وسائل التواصل الاجتماعي",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني",
    instagram: "إنستغرام",
    facebook: "فيسبوك",
    youtube: "يوتيوب",
    behance: "بيهانس",
    linkedin: "لينكدإن",
    siteAdmin: "إدارة الموقع",
    copyright: "©",
    backToTop: "العودة إلى الأعلى ↑"
  }
};

const featuredProjects = [
  {
    featured: true,
    title: { en: "Center Safi — Brand Stationery", ar: "مركز صافي — هوية وقرطاسية" },
    category: { en: "Brand identity", ar: "هوية بصرية" },
    description: {
      en: "A cohesive identity presented across business cards, letterhead and branded stationery.",
      ar: "هوية متكاملة تظهر على بطاقات العمل والمراسلات والمطبوعات."
    },
    image_url: "imgs/portfolio/center-safi-identity.jpg"
  },
  {
    featured: true,
    title: { en: "Dreams City — Real Estate Campaign", ar: "دريمز سيتي — حملة عقارية" },
    category: { en: "Social media campaign", ar: "حملة للسوشيال ميديا" },
    description: {
      en: "A colorful campaign visual presenting a family residential community.",
      ar: "تصميم إعلاني ملوّن للتعريف بمشروع سكني عائلي."
    },
    image_url: "imgs/portfolio/dreams-city-campaign.jpg"
  },
  {
    featured: true,
    title: { en: "Al-Asrah — Dental Promotion", ar: "الأسرة — عرض لطب الأسنان" },
    category: { en: "Social media design", ar: "تصميم للسوشيال ميديا" },
    description: {
      en: "A dental promotion for clear aligners, designed for a social campaign.",
      ar: "تصميم ترويجي لتقويم الأسنان الشفاف ضمن حملة على وسائل التواصل."
    },
    image_url: "imgs/portfolio/al-asrah-dental-campaign.jpg"
  },
  {
    featured: true,
    title: { en: "Aston Martin — Pre-Owned Campaign", ar: "أستون مارتن — حملة سيارات مستعملة" },
    category: { en: "Automotive promotion", ar: "إعلان سيارات" },
    description: {
      en: "A premium automotive promotion built around a pre-owned vehicle offer.",
      ar: "تصميم ترويجي أنيق لعرض سيارة أستون مارتن مستعملة."
    },
    image_url: "imgs/portfolio/aston-martin-campaign.jpg"
  },
  {
    featured: true,
    title: { en: "HP — Laptop Sale", ar: "HP — عرض أجهزة لابتوب" },
    category: { en: "Product advertising", ar: "إعلان منتج" },
    description: {
      en: "A bold retail visual promoting a laptop sale.",
      ar: "تصميم إعلاني جريء للترويج لعرض أجهزة لابتوب."
    },
    image_url: "imgs/portfolio/hp-laptop-campaign.jpg"
  },
  {
    featured: true,
    title: { en: "Fashion Sale Campaign", ar: "حملة تخفيضات للأزياء" },
    category: { en: "Fashion advertising", ar: "إعلان أزياء" },
    description: {
      en: "A high-contrast fashion sale graphic for digital promotion.",
      ar: "تصميم رقمي لعرض تخفيضات الأزياء بأسلوب لافت."
    },
    image_url: "imgs/portfolio/fashion-sale-campaign.jpg"
  },
  {
    featured: true,
    title: { en: "Ladies’ Party — Event Poster", ar: "حفلة نسائية — ملصق فعالية" },
    category: { en: "Event design", ar: "تصميم فعالية" },
    description: {
      en: "A nightlife event poster with a bold editorial layout.",
      ar: "ملصق لفعالية بأسلوب بصري جريء وتنسيق تحريري."
    },
    image_url: "imgs/portfolio/ladies-party-poster.jpg"
  },
  {
    featured: true,
    title: { en: "Almarai — Strawberry Milk Campaign", ar: "المراعي — حملة حليب الفراولة" },
    category: { en: "Animated social media", ar: "تصميم متحرك للسوشيال ميديا" },
    description: {
      en: "An animated product creative for a strawberry milk campaign.",
      ar: "تصميم إعلاني متحرك لحملة حليب بنكهة الفراولة."
    },
    image_url: "imgs/portfolio/almarai-campaign.gif"
  },
  {
    featured: true,
    title: { en: "L’Oréal Elseve — Hair Care", ar: "لوريال إلفيف — العناية بالشعر" },
    category: { en: "Animated product advertising", ar: "إعلان منتج متحرك" },
    description: {
      en: "An animated product visual for a hair-care campaign.",
      ar: "تصميم منتج متحرك ضمن حملة للعناية بالشعر."
    },
    image_url: "imgs/portfolio/elseve-hair-care-campaign.gif"
  },
  {
    featured: true,
    title: { en: "Center Safi — Dark Stationery", ar: "مركز صافي — قرطاسية بالهوية الداكنة" },
    category: { en: "Brand mockup", ar: "تطبيقات الهوية البصرية" },
    description: {
      en: "A dark stationery mockup exploring another presentation of the Center Safi identity.",
      ar: "عرض بديل لهوية مركز صافي على بطاقات العمل والقرطاسية الداكنة."
    },
    image_url: "imgs/portfolio/center-safi-dark-identity.jpg"
  },
  {
    featured: true,
    title: { en: "Arabic Social Media Design", ar: "تصميم منشور عربي للسوشيال ميديا" },
    category: { en: "Social media design", ar: "تصميم للسوشيال ميديا" },
    description: {
      en: "An Arabic-language awareness post presented with a soft floral visual.",
      ar: "منشور توعوي باللغة العربية بتكوين بصري هادئ وزهور."
    },
    image_url: "imgs/portfolio/design-influencers-post.jpg"
  },
  {
    featured: true,
    title: { en: "Audi — Automotive Promotion", ar: "أودي — إعلان سيارات" },
    category: { en: "Automotive advertising", ar: "إعلان سيارات" },
    description: {
      en: "A bold automotive promotion featuring an Audi vehicle.",
      ar: "تصميم إعلاني جريء يبرز سيارة أودي."
    },
    image_url: "imgs/portfolio/audi-promotion.jpg"
  },
  {
    featured: true,
    title: { en: "Helicopter 3D Model", ar: "نموذج مروحية ثلاثي الأبعاد" },
    category: { en: "3D modeling & rendering", ar: "النمذجة والإخراج ثلاثي الأبعاد" },
    description: {
      en: "A helicopter model staged on a rooftop helipad.",
      ar: "نموذج مروحية على منصة هبوط فوق سطح مبنى."
    },
    image_url: "imgs/portfolio/helicopter-final-render.jpg"
  },
  {
    featured: true,
    title: { en: "Village Market Environment", ar: "بيئة سوق القرية" },
    category: { en: "3D environment art", ar: "تصميم بيئات ثلاثية الأبعاد" },
    description: {
      en: "A colorful 3D market scene with timber stalls and playful details.",
      ar: "مشهد سوق ثلاثي الأبعاد بأكشاك خشبية وتفاصيل ملوّنة."
    },
    image_url: "imgs/portfolio/stylized-market-midterm-retake.jpg"
  },
  {
    featured: true,
    title: { en: "Storybook Cottage Scene", ar: "كوخ من عالم الحكايات" },
    category: { en: "3D environment art", ar: "تصميم بيئات ثلاثية الأبعاد" },
    description: {
      en: "A whimsical cottage, tree and stone path brought together in a 3D scene.",
      ar: "مشهد ثلاثي الأبعاد يجمع كوخًا خياليًا وشجرة وممرًا حجريًا."
    },
    image_url: "imgs/portfolio/stylized-house-midterm.jpg"
  },
  {
    featured: true,
    title: { en: "Modern Bedroom Interior", ar: "تصميم غرفة نوم عصرية" },
    category: { en: "Interior visualization", ar: "تصور داخلي ثلاثي الأبعاد" },
    description: {
      en: "A warm, contemporary bedroom visualization with carefully composed lighting and materials.",
      ar: "تصور داخلي لغرفة نوم عصرية بألوان دافئة وإضاءة وخامات متناسقة."
    },
    image_url: "imgs/portfolio/arnold-interior-render.jpg"
  },
  {
    featured: true,
    title: { en: "Gran Hotel — Architectural Visualization", ar: "فندق Gran Hotel — تصور معماري" },
    category: { en: "Architectural visualization", ar: "تصور معماري ثلاثي الأبعاد" },
    description: {
      en: "A detailed 3D hotel exterior with a distinctive facade and streetscape.",
      ar: "تصميم خارجي ثلاثي الأبعاد لفندق بواجهة مميزة ومشهد شارع متكامل."
    },
    image_url: "imgs/portfolio/gran-hotel-3d-model.jpg"
  },
  {
    featured: true,
    title: { en: "Modern City Building Animation", ar: "تحريك مبنى في مدينة عصرية" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "An animated city scene featuring a contemporary building and moving traffic.",
      ar: "مشهد مدينة متحرك يبرز مبنى عصريًا وحركة المرور."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-01.mp4",
    poster_url: "imgs/portfolio/motion/poster-01.jpg"
  },
  {
    featured: true,
    title: { en: "Digital Content Animation", ar: "رسوم متحركة للمحتوى الرقمي" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "A playful animation presenting digital video content on a tablet.",
      ar: "تحريك توضيحي يعرض محتوى فيديو رقميًا على جهاز لوحي."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-08.mp4",
    poster_url: "imgs/portfolio/motion/poster-08.jpg"
  },
  {
    featured: true,
    title: { en: "Task Planning Animation", ar: "تحريك لتنظيم المهام" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "A bright motion piece built around planning, checklists and productivity.",
      ar: "تصميم متحرك بألوان زاهية حول التخطيط وقوائم المهام والإنتاجية."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-09.mp4",
    poster_url: "imgs/portfolio/motion/poster-09.jpg"
  },
  {
    featured: true,
    title: { en: "Ramadan Cityscape", ar: "مشهد مدينة في أجواء رمضانية" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "A night city scene framed by a crescent moon and mosque minarets.",
      ar: "مشهد ليلي لمدينة يزينه الهلال ومآذن المسجد."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-10.mp4",
    poster_url: "imgs/portfolio/motion/poster-10.jpg"
  },
  {
    featured: true,
    title: { en: "Al Sahm Real Estate Logo Animation", ar: "تحريك شعار شركة السهم للعقارات" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "A logo animation for Al Sahm Real Estate and Investment.",
      ar: "تحريك شعار شركة السهم للعقارات والاستثمار."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-12.mp4",
    poster_url: "imgs/portfolio/motion/poster-12.jpg"
  },
  {
    featured: true,
    title: { en: "Email Marketing Animation", ar: "موشن جرافيك للتسويق بالبريد الإلكتروني" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "An animated email concept featuring a message appearing from an envelope.",
      ar: "مشهد متحرك لرسالة إلكترونية تظهر من داخل ظرف."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-15.mp4",
    poster_url: "imgs/portfolio/motion/poster-15.jpg"
  },
  {
    featured: true,
    title: { en: "Video Production Animation", ar: "موشن جرافيك للإنتاج المرئي" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "A motion piece featuring a microphone, film clapperboard and production tools.",
      ar: "مشهد موشن جرافيك يضم ميكروفونًا ولوح تصوير وأدوات إنتاج."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-16.mp4",
    poster_url: "imgs/portfolio/motion/poster-16.jpg"
  },
  {
    featured: true,
    title: { en: "Leave a Creative Mark", ar: "اترك بصمة إبداعية" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "A creative motion piece inspired by the message “Leave a creative mark.”",
      ar: "تصميم موشن جرافيك مستوحى من عبارة «اترك بصمة إبداعية»."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-17.mp4",
    poster_url: "imgs/portfolio/motion/poster-17.jpg"
  },
  {
    featured: true,
    title: { en: "Ideas in Motion", ar: "أفكار تتحرك" },
    category: { en: "Motion graphics", ar: "موشن جرافيك" },
    description: {
      en: "An animated laptop scene surrounded by symbols of ideas and communication.",
      ar: "مشهد حاسوب متحرك تحيط به رموز الأفكار والتواصل."
    },
    video_url: "imgs/portfolio/motion/motion-graphic-20.mp4",
    poster_url: "imgs/portfolio/motion/poster-20.jpg"
  }
];

let currentLanguage = "en";
let currentTheme = "light";
let projectStatusKey = "projectLoading";
let displayedProjects = [];

function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error(`Could not read the ${key} preference:`, error);
    return null;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.error(`Could not save the ${key} preference:`, error);
  }
}

function setMenuOpen(isOpen) {
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", translations[currentLanguage][isOpen ? "closeMenu" : "openMenu"]);
  navigation.classList.toggle("is-open", isOpen);
}

function applyTranslations(language) {
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = dictionary[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", dictionary[element.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = dictionary[element.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", dictionary[element.dataset.i18nContent]);
  });

  document.title = dictionary.pageTitle;
  projectStatus.textContent = projectStatusKey ? dictionary[projectStatusKey] : "";
  document.querySelectorAll("[data-project-image]").forEach((image) => {
    image.alt = `${image.dataset.projectTitle} ${dictionary.projectPreview}`;
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  setMenuOpen(menu.getAttribute("aria-expanded") === "true");
  themeToggle.setAttribute("aria-label", dictionary[currentTheme === "light" ? "switchToDark" : "switchToLight"]);
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.setAttribute("aria-label", translations[currentLanguage][theme === "light" ? "switchToDark" : "switchToLight"]);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#171819" : "#f8f6f2");
}

menu.addEventListener("click", () => {
  setMenuOpen(menu.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menu.focus();
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentLanguage = button.dataset.language;
    savePreference("portfolio-language", currentLanguage);
    applyTranslations(currentLanguage);
    renderProjects();
  });
});

themeToggle.addEventListener("click", () => {
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  savePreference("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

currentYear.textContent = String(new Date().getFullYear());

function getProjectText(project, field) {
  const value = project[field];
  return typeof value === "string" ? value : value[currentLanguage] || value.en;
}

function renderProjects() {
  projectGrid.replaceChildren(...displayedProjects.map(createProjectCard));
}

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";
  if (project.featured) article.classList.add("project-card-featured");
  if (project.video_url) article.classList.add("project-card-video");
  const projectTitle = getProjectText(project, "title");

  const cover = document.createElement("div");
  cover.className = "project-cover";

  if (project.video_url) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", projectTitle);
    if (project.poster_url) video.poster = project.poster_url;
    video.src = project.video_url;
    cover.append(video);
  } else if (project.image_url) {
    const image = document.createElement("img");
    image.src = project.image_url;
    image.alt = "";
    image.dataset.projectImage = "";
    image.dataset.projectTitle = projectTitle;
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("error", () => {
      const fallback = document.createElement("span");
      fallback.className = "project-cover-fallback";
      fallback.setAttribute("aria-hidden", "true");
      fallback.textContent = projectTitle.trim().slice(0, 1).toUpperCase();
      cover.replaceChildren(fallback);
    }, { once: true });
    cover.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "project-cover-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = projectTitle.trim().slice(0, 1).toUpperCase();
    cover.append(fallback);
  }

  const content = document.createElement("div");
  content.className = "project-card-content";

  const category = document.createElement("p");
  category.className = "project-category";
  category.textContent = getProjectText(project, "category");

  const title = document.createElement("h3");
  title.textContent = projectTitle;

  const description = document.createElement("p");
  description.className = "project-card-description";
  description.textContent = getProjectText(project, "description");

  content.append(category, title, description);
  const links = document.createElement("div");
  links.className = "project-links";

  for (const [label, url] of [["viewProject", project.project_url], ["source", project.source_url]]) {
    if (!url) continue;

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const linkLabel = document.createElement("span");
    linkLabel.dataset.i18n = label;
    linkLabel.textContent = translations[currentLanguage][label];
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = " ↗";
    link.append(linkLabel, arrow);
    links.append(link);
  }

  if (links.childElementCount > 0) content.append(links);
  article.append(cover, content);
  return article;
}

async function loadProjects() {
  displayedProjects = featuredProjects;
  renderProjects();

  if (!window.portfolioSupabase.isConfigured()) {
    projectStatusKey = displayedProjects.length ? "" : "projectNotConfigured";
    applyTranslations(currentLanguage);
    return;
  }

  try {
    const { data, error } = await window.portfolioSupabase
      .getClient()
      .from("projects")
      .select("id, title, category, description, image_url, project_url, source_url, sort_order, created_at")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) throw error;

    displayedProjects = [...featuredProjects, ...data];
    renderProjects();
    projectStatusKey = displayedProjects.length ? "" : "noProjects";
    applyTranslations(currentLanguage);
  } catch (error) {
    console.error("Could not load portfolio projects:", error);
    projectStatusKey = "projectLoadError";
    applyTranslations(currentLanguage);
  }
}

const savedLanguage = readPreference("portfolio-language");
if (savedLanguage === "en" || savedLanguage === "ar") {
  currentLanguage = savedLanguage;
}

const savedTheme = readPreference("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  currentTheme = savedTheme;
}

applyTranslations(currentLanguage);
applyTheme(currentTheme);

const toolList = document.querySelector(".tool-list");
if (toolList && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const toolItems = toolList.querySelectorAll("li");
  toolList.classList.add("is-reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  toolItems.forEach((item, index) => {
    item.style.setProperty("--stagger-index", String(index));
    revealObserver.observe(item);
  });
}

loadProjects();
