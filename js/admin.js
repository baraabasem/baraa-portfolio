const loginForm = document.getElementById("login-form");
const dashboard = document.getElementById("admin-dashboard");
const message = document.getElementById("admin-message");
const projectForm = document.getElementById("project-form");
const projectList = document.getElementById("admin-project-list");
const projectListStatus = document.getElementById("project-list-status");
const saveButton = document.getElementById("save-project");
const cancelEditButton = document.getElementById("cancel-edit");
const importProjectsButton = document.getElementById("import-existing-projects");
const projectImageUrlInput = document.getElementById("project-image");
const projectImageFileInput = document.getElementById("project-image-file");
const projectImageDropzone = document.getElementById("project-image-dropzone");
const projectImagePreview = document.getElementById("project-image-preview");
const projectImagePreviewImage = document.getElementById("project-image-preview-image");
const projectImageUploadStatus = document.getElementById("project-image-upload-status");
const siteContentForm = document.getElementById("site-content-form");
const siteContentStatus = document.getElementById("site-content-status");
const siteContentSaveButton = document.getElementById("save-site-content");
const siteCopyGroups = document.getElementById("site-copy-groups");
const siteSkillsEditor = document.getElementById("site-skills-editor");
const siteLinksFields = document.getElementById("site-links-fields");
const brandImageUrlInput = document.getElementById("site-brand-image");
const brandImageFileInput = document.getElementById("site-brand-image-file");
const brandImageDropzone = document.getElementById("brand-image-dropzone");
const brandImagePreview = document.getElementById("brand-image-preview");
const brandImagePreviewImage = document.getElementById("brand-image-preview-image");
const clearBrandImageButton = document.getElementById("clear-brand-image");
const brandImageUploadStatus = document.getElementById("brand-image-upload-status");
const clientState = window.portfolioSupabase;
const languageButtons = document.querySelectorAll("[data-admin-language]");
const themeToggle = document.getElementById("admin-theme-toggle");
const translations = {
  en: {
    pageTitle: "Portfolio admin — Baraa Abu Taima",
    adminNavigation: "Admin navigation",
    language: "Language",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    viewPortfolio: "View portfolio",
    privateArea: "Private area",
    portfolioLabel: "Portfolio",
    adminLabel: "admin.",
    signInDescription: "Sign in with the administrator account you configured in Supabase to manage published projects.",
    administratorSignIn: "Administrator sign in",
    emailAddress: "Email address",
    password: "Password",
    signIn: "Sign in",
    forgotPassword: "Forgot password?",
    contentManagement: "Content management",
    yourProjects: "Your projects",
    signOut: "Sign out",
    addProject: "Add a project",
    projectName: "Project name",
    projectNameArabic: "Project name (Arabic)",
    category: "Category",
    categoryArabic: "Category (Arabic)",
    categoryPlaceholder: "Brand identity",
    shortDescription: "Short description",
    descriptionArabic: "Short description (Arabic)",
    coverImageUrl: "Cover image URL",
    coverImageUploadPrompt: "Drop a cover image here or click to choose",
    coverImageUploadHint: "JPG, PNG, or WebP · Max 15 MB",
    coverImageSelected: "{file} selected. Save project to upload it.",
    invalidCoverImage: "Choose a JPG, PNG, or WebP image no larger than 15 MB.",
    coverImageUploadFailed: "Could not upload the cover image: {error}",
    coverImageCleanupFailed: "The project save failed ({error}), and the uploaded cover image could not be removed.",
    optionalMedia: "(optional, HTTPS or site file path)",
    videoUrl: "Video URL",
    videoPosterUrl: "Video poster URL",
    projectUrl: "Project URL",
    optional: "(optional)",
    sourceUrl: "Source URL",
    displayOrder: "Display order",
    publishProject: "Publish this project on my portfolio",
    saveProject: "Save project",
    cancelEdit: "Cancel edit",
    allProjects: "All projects",
    draftsDescription: "Drafts are only visible here. Published projects appear in the Work section.",
    importExistingProjects: "Import existing site projects",
    importExistingConfirm: "Import all existing portfolio projects into the dashboard? This keeps them visible and makes them editable. Existing matching projects will not be overwritten.",
    importingProjects: "Importing existing projects…",
    importedProjects: "Existing projects are now managed here.",
    projectsAlreadyImported: "Existing site projects have already been imported.",
    hideProject: "Unpublish",
    publishFromList: "Publish",
    projectVisibilityUpdated: "Project visibility updated.",
    siteContentTitle: "Website content and settings",
    siteContentDescription: "Edit the website text in both languages, media, links, skills, and CV.",
    siteMediaTitle: "Images and CV",
    brandImageUrl: "Profile photo URL or site path (optional)",
    brandImageUploadPrompt: "Drop an image here or click to choose",
    brandImageUploadHint: "JPG, PNG, or WebP · Max 5 MB",
    brandImageSelected: "{file} selected. Save website changes to upload it.",
    brandImageCurrent: "Current profile photo",
    brandImageRemoved: "Profile photo will be removed when you save.",
    clearBrandImage: "Remove profile photo",
    invalidBrandImage: "Choose a JPG, PNG, or WebP image no larger than 5 MB.",
    brandImageUploadFailed: "Could not upload the profile photo: {error}",
    brandImageCleanupFailed: "Changes were saved, but the previous profile photo could not be removed.",
    heroImageUrl: "Hero image URL",
    aboutImageUrl: "About image URL",
    cvUrl: "Current CV URL or site path",
    viewCurrentCV: "View current CV",
    uploadCV: "Upload replacement PDF (max 15 MB)",
    siteLinksTitle: "Contact and social links",
    brandFirstName: "First name",
    brandLastName: "Last name",
    whatsappLink: "WhatsApp link",
    emailLink: "Email address",
    instagramLink: "Instagram link",
    facebookLink: "Facebook link",
    youtubeLink: "YouTube link",
    behanceLink: "Behance link",
    linkedinLink: "LinkedIn link",
    siteSkillsTitle: "Skills and tools",
    addSkill: "Add skill",
    skillName: "Skill or tool name",
    skillNameArabic: "Arabic name (optional)",
    skillIconUrl: "Icon URL or site path",
    removeSkill: "Remove",
    siteCopyTitle: "All website text",
    siteCopyDescription: "Search a label, then edit its English and Arabic versions.",
    searchSiteCopy: "Search website text",
    saveSiteContent: "Save website changes",
    savingSiteContent: "Saving website changes…",
    siteContentSaved: "Website content saved.",
    siteContentSaveFailed: "Could not save website content: {error}",
    siteContentLoadFailed: "Could not load website settings: {error}",
    englishText: "English",
    arabicText: "Arabic",
    invalidCV: "Choose a PDF file no larger than 15 MB.",
    skillNameRequired: "Every skill needs a name.",
    cvUploadFailed: "Could not upload the CV: {error}",
    contentNavigation: "Site and navigation",
    contentHome: "Home",
    contentWork: "Work",
    contentAbout: "About",
    contentServices: "Services",
    contentSkills: "Skills",
    contentJourney: "Journey",
    contentContact: "Contact",
    contentFooter: "Footer and social",
    contentOther: "Other",
    backToPortfolio: "← Back to portfolio",
    saving: "Saving…",
    editProject: "Edit project",
    updateProject: "Update project",
    published: "Published",
    draft: "Draft",
    edit: "Edit",
    delete: "Delete",
    loadingProjects: "Loading projects…",
    noProjects: "No projects yet. Add your first project above.",
    invalidUrl: "{field} must be a valid URL.",
    httpsRequired: "{field} must use HTTPS.",
    invalidMediaPath: "{field} must be an HTTPS URL or a supported file under imgs/portfolio/.",
    schemaUpdateRequired: "Update the Supabase database by running the latest supabase/schema.sql before importing or managing projects.",
    deleteConfirm: 'Delete "{title}"? This cannot be undone.',
    projectDeleted: "Project deleted.",
    couldNotDeleteProject: "Could not delete the project: {error}",
    noAdminAccess: "This account does not have administrator access. Ask the site owner to grant access.",
    configureBeforeSignIn: "Configure the Supabase URL and public anon key in js/supabase-config.js before signing in.",
    invalidCredentials: "Invalid email or password.",
    emailNotConfirmed: "Please confirm your email address before signing in.",
    networkError: "Could not reach the server. Check your connection and try again.",
    signInFailed: "Sign-in failed: {error}",
    configureBeforePasswordReset: "Configure the Supabase project URL and public anon key before requesting a password reset.",
    enterEmail: "Enter your account email first.",
    passwordResetSent: "If an account exists for this address, Supabase will send a password-reset link.",
    passwordResetFailed: "Could not request a password reset: {error}",
    projectSaved: "Project saved.",
    saveProjectFailed: "Could not save the project: {error}",
    signedOut: "You have been signed out.",
    signOutFailed: "Could not sign out: {error}",
    configureAdmin: "Add your Supabase project URL and public anon key to js/supabase-config.js to enable the admin dashboard.",
    initializeFailed: "Could not initialize the admin dashboard: {error}",
    loadProjectsFailed: "Could not load projects: {error}",
    unknownError: "Unknown error."
  },
  ar: {
    pageTitle: "لوحة إدارة الأعمال — براء أبو تيمة",
    adminNavigation: "التنقل في لوحة الإدارة",
    language: "اللغة",
    switchToDark: "التبديل إلى الوضع الداكن",
    switchToLight: "التبديل إلى الوضع الفاتح",
    viewPortfolio: "معاينة المعرض",
    privateArea: "مساحة خاصة",
    portfolioLabel: "لوحة",
    adminLabel: "الإدارة",
    signInDescription: "سجّل الدخول بحساب المسؤول المُعدّ في Supabase لإدارة المشاريع المنشورة.",
    administratorSignIn: "تسجيل دخول المسؤول",
    emailAddress: "عنوان البريد الإلكتروني",
    password: "كلمة المرور",
    signIn: "تسجيل الدخول",
    forgotPassword: "هل نسيت كلمة المرور؟",
    contentManagement: "إدارة المحتوى",
    yourProjects: "مشاريعك",
    signOut: "تسجيل الخروج",
    addProject: "إضافة مشروع",
    projectName: "اسم المشروع",
    projectNameArabic: "اسم المشروع بالعربية",
    category: "التصنيف",
    categoryArabic: "التصنيف بالعربية",
    categoryPlaceholder: "هوية بصرية",
    shortDescription: "وصف مختصر",
    descriptionArabic: "الوصف المختصر بالعربية",
    coverImageUrl: "رابط صورة الغلاف",
    coverImageUploadPrompt: "اسحب صورة الغلاف إلى هنا أو اضغط لاختيارها",
    coverImageUploadHint: "JPG أو PNG أو WebP · الحد الأقصى 15 ميغابايت",
    coverImageSelected: "تم اختيار {file}. احفظ المشروع لرفعها.",
    invalidCoverImage: "اختر صورة JPG أو PNG أو WebP لا يتجاوز حجمها 15 ميغابايت.",
    coverImageUploadFailed: "تعذر رفع صورة الغلاف: {error}",
    coverImageCleanupFailed: "تعذر حفظ المشروع ({error})، وتعذر أيضًا حذف صورة الغلاف التي رُفعت.",
    optionalMedia: "(اختياري، رابط HTTPS أو مسار ملف بالموقع)",
    videoUrl: "رابط الفيديو",
    videoPosterUrl: "رابط صورة غلاف الفيديو",
    projectUrl: "رابط المشروع",
    optional: "(اختياري)",
    sourceUrl: "رابط المصدر",
    displayOrder: "ترتيب العرض",
    publishProject: "انشر هذا المشروع على معرضي",
    saveProject: "حفظ المشروع",
    cancelEdit: "إلغاء التعديل",
    allProjects: "كل المشاريع",
    draftsDescription: "المسودات تظهر هنا فقط، أما المشاريع المنشورة فتظهر في قسم الأعمال.",
    importExistingProjects: "استيراد مشاريع الموقع الحالية",
    importExistingConfirm: "هل تريد استيراد كل المشاريع الحالية إلى لوحة الإدارة؟ ستبقى ظاهرة ويمكن تعديلها، ولن تُستبدل المشاريع المطابقة الموجودة مسبقًا.",
    importingProjects: "جارٍ استيراد المشاريع الحالية…",
    importedProjects: "أصبحت المشاريع الحالية تُدار من هذه اللوحة.",
    projectsAlreadyImported: "تم استيراد مشاريع الموقع الحالية مسبقًا.",
    hideProject: "إلغاء النشر",
    publishFromList: "نشر",
    projectVisibilityUpdated: "تم تحديث حالة ظهور المشروع.",
    siteContentTitle: "محتوى الموقع وإعداداته",
    siteContentDescription: "عدّل نصوص الموقع باللغتين والصور والروابط والمهارات والسيرة الذاتية.",
    siteMediaTitle: "الصور والسيرة الذاتية",
    brandImageUrl: "رابط الصورة الشخصية أو مسارها داخل الموقع",
    brandImageUploadPrompt: "اسحب الصورة إلى هنا أو اضغط لاختيارها من الجهاز",
    brandImageUploadHint: "JPG أو PNG أو WebP · الحد الأقصى 5 ميغابايت",
    brandImageSelected: "تم اختيار {file}. احفظ تعديلات الموقع لرفعها.",
    brandImageCurrent: "الصورة الشخصية الحالية",
    brandImageRemoved: "ستُحذف الصورة الشخصية عند حفظ التغييرات.",
    clearBrandImage: "إزالة الصورة الشخصية",
    invalidBrandImage: "اختر صورة JPG أو PNG أو WebP لا يتجاوز حجمها 5 ميغابايت.",
    brandImageUploadFailed: "تعذر رفع الصورة الشخصية: {error}",
    brandImageCleanupFailed: "حُفظت التغييرات، لكن تعذر حذف الصورة الشخصية السابقة.",
    heroImageUrl: "رابط صورة الواجهة",
    aboutImageUrl: "رابط صورة نبذة عني",
    cvUrl: "رابط أو مسار السيرة الذاتية الحالية",
    viewCurrentCV: "عرض السيرة الذاتية الحالية",
    uploadCV: "رفع ملف PDF بديل (حتى 15 ميغابايت)",
    siteLinksTitle: "روابط التواصل والحسابات",
    brandFirstName: "الاسم الأول",
    brandLastName: "اسم العائلة",
    whatsappLink: "رابط واتساب",
    emailLink: "البريد الإلكتروني",
    instagramLink: "رابط إنستغرام",
    facebookLink: "رابط فيسبوك",
    youtubeLink: "رابط يوتيوب",
    behanceLink: "رابط بيهانس",
    linkedinLink: "رابط لينكدإن",
    siteSkillsTitle: "المهارات والأدوات",
    addSkill: "إضافة مهارة",
    skillName: "اسم المهارة أو الأداة",
    skillNameArabic: "الاسم بالعربية (اختياري)",
    skillIconUrl: "رابط الأيقونة أو مسارها بالموقع",
    removeSkill: "إزالة",
    siteCopyTitle: "كل نصوص الموقع",
    siteCopyDescription: "ابحث عن اسم الحقل ثم عدّل النص بالإنجليزية والعربية.",
    searchSiteCopy: "البحث في نصوص الموقع",
    saveSiteContent: "حفظ تعديلات الموقع",
    savingSiteContent: "جارٍ حفظ تعديلات الموقع…",
    siteContentSaved: "تم حفظ محتوى الموقع.",
    siteContentSaveFailed: "تعذر حفظ محتوى الموقع: {error}",
    siteContentLoadFailed: "تعذر تحميل إعدادات الموقع: {error}",
    englishText: "الإنجليزية",
    arabicText: "العربية",
    invalidCV: "اختر ملف PDF لا يتجاوز حجمه 15 ميغابايت.",
    skillNameRequired: "يجب إدخال اسم لكل مهارة.",
    cvUploadFailed: "تعذر رفع السيرة الذاتية: {error}",
    contentNavigation: "الموقع والتنقل",
    contentHome: "الرئيسية",
    contentWork: "الأعمال",
    contentAbout: "نبذة عني",
    contentServices: "الخدمات",
    contentSkills: "المهارات",
    contentJourney: "الرحلة",
    contentContact: "التواصل",
    contentFooter: "التذييل وروابط التواصل",
    contentOther: "أخرى",
    backToPortfolio: "← العودة إلى المعرض",
    saving: "جارٍ الحفظ…",
    editProject: "تعديل المشروع",
    updateProject: "تحديث المشروع",
    published: "منشور",
    draft: "مسودة",
    edit: "تعديل",
    delete: "حذف",
    loadingProjects: "جارٍ تحميل المشاريع…",
    noProjects: "لا توجد مشاريع بعد. أضف مشروعك الأول أعلاه.",
    invalidUrl: "أدخل رابطًا صالحًا لحقل {field}.",
    httpsRequired: "يجب أن يستخدم رابط {field} بروتوكول HTTPS.",
    invalidMediaPath: "يجب أن يكون {field} رابط HTTPS أو مسار ملف مدعومًا داخل imgs/portfolio/.",
    schemaUpdateRequired: "حدّث قاعدة بيانات Supabase بتشغيل آخر نسخة من supabase/schema.sql قبل استيراد المشاريع أو إدارتها.",
    deleteConfirm: "هل تريد حذف «{title}»؟ لا يمكن التراجع عن هذا الإجراء.",
    projectDeleted: "تم حذف المشروع.",
    couldNotDeleteProject: "تعذر حذف المشروع: {error}",
    noAdminAccess: "هذا الحساب لا يملك صلاحية المسؤول. اطلب من مالك الموقع منحك الصلاحية.",
    configureBeforeSignIn: "أضف رابط Supabase ومفتاح anon العام في js/supabase-config.js قبل تسجيل الدخول.",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    emailNotConfirmed: "يرجى تأكيد بريدك الإلكتروني قبل تسجيل الدخول.",
    networkError: "تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مجددًا.",
    signInFailed: "تعذر تسجيل الدخول: {error}",
    configureBeforePasswordReset: "أضف رابط مشروع Supabase ومفتاح anon العام قبل طلب إعادة تعيين كلمة المرور.",
    enterEmail: "أدخل البريد الإلكتروني للحساب أولًا.",
    passwordResetSent: "إذا كان هناك حساب بهذا البريد، سيرسل Supabase رابطًا لإعادة تعيين كلمة المرور.",
    passwordResetFailed: "تعذر طلب إعادة تعيين كلمة المرور: {error}",
    projectSaved: "تم حفظ المشروع.",
    saveProjectFailed: "تعذر حفظ المشروع: {error}",
    signedOut: "تم تسجيل الخروج.",
    signOutFailed: "تعذر تسجيل الخروج: {error}",
    configureAdmin: "أضف رابط مشروع Supabase ومفتاح anon العام إلى js/supabase-config.js لتمكين لوحة الإدارة.",
    initializeFailed: "تعذرت تهيئة لوحة الإدارة: {error}",
    loadProjectsFailed: "تعذر تحميل المشاريع: {error}",
    unknownError: "حدث خطأ غير معروف."
  }
};
let supabaseClient;
let editingId = null;
let currentLanguage = "en";
let currentTheme = "light";
let currentMessage = null;
let projectListState = null;
let adminProjects = [];
let siteContentState = null;
let pendingProjectImageFile = null;
let projectImagePreviewObjectUrl = null;
let projectImageUploadMessageKey = "";
let projectImageUploadMessageParams = {};
let projectImageUploadMessageIsError = false;
let pendingBrandImageFile = null;
let brandImagePreviewObjectUrl = null;
let brandImageUploadMessageKey = "";
let brandImageUploadMessageParams = {};
let brandImageUploadMessageIsError = false;

const brandImageMimeTypes = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp"
};
const maxBrandImageSize = 5 * 1024 * 1024;
const maxProjectImageSize = 15 * 1024 * 1024;

function translate(key, params = {}) {
  let text = translations[currentLanguage][key] || translations.en[key] || key;
  Object.entries(params).forEach(([name, value]) => {
    text = text.split(`{${name}}`).join(String(value));
  });
  return text;
}

function renderMessage() {
  if (!currentMessage) {
    message.textContent = "";
    message.classList.remove("is-error");
    return;
  }

  const params = { ...currentMessage.params };
  if (params.fieldKey) params.field = translate(params.fieldKey);
  message.textContent = translate(currentMessage.key, params);
  message.classList.toggle("is-error", currentMessage.isError);
}

function setMessage(key, isError = false, params = {}) {
  currentMessage = key ? { key, isError, params } : null;
  renderMessage();
}

function setError(error, fallbackKey) {
  if (error?.translationKey) {
    setMessage(error.translationKey, true, error.translationParams);
    return;
  }

  const knownErrors = {
    "Invalid login credentials": "invalidCredentials",
    "Email not confirmed": "emailNotConfirmed",
    "Failed to fetch": "networkError"
  };
  const key = knownErrors[error?.message];
  if (key) {
    setMessage(key, true);
    return;
  }

  setMessage(fallbackKey, true, { error: error?.message || translate("unknownError") });
}

function renderProjectListStatus() {
  projectListStatus.textContent = projectListState
    ? translate(projectListState.key, projectListState.params)
    : "";
}

function setProjectListStatus(key, params = {}) {
  projectListState = key ? { key, params } : null;
  renderProjectListStatus();
}

function renderAdminProjects() {
  projectList.replaceChildren(...adminProjects
    .filter((project) => project.legacy_key !== "featured-import-marker")
    .map(createAdminProject));
}

function getDefaultAdminSiteContent() {
  const defaults = window.portfolioDefaultSiteContent;
  return {
    translations: {
      en: { ...window.portfolioTranslations.en },
      ar: { ...window.portfolioTranslations.ar }
    },
    brand: { ...defaults.brand },
    media: { ...defaults.media },
    links: { ...defaults.links },
    skills: defaults.skills.map((skill) => ({ ...skill }))
  };
}

function mergeAdminSiteContent(savedContent) {
  const defaults = getDefaultAdminSiteContent();
  if (!savedContent || typeof savedContent !== "object") return defaults;

  return {
    translations: {
      en: { ...defaults.translations.en, ...(savedContent.translations?.en || {}) },
      ar: { ...defaults.translations.ar, ...(savedContent.translations?.ar || {}) }
    },
    brand: { ...defaults.brand, ...(savedContent.brand || {}) },
    media: { ...defaults.media, ...(savedContent.media || {}) },
    links: { ...defaults.links, ...(savedContent.links || {}) },
    skills: Array.isArray(savedContent.skills) ? savedContent.skills : defaults.skills
  };
}

function getCopyGroup(key) {
  if (/^(pageTitle|metaDescription|skipLink|mainNavigation|brandHome|openMenu|closeMenu|language|switchTo)/.test(key) || ["home", "work", "about", "skills", "journey", "getInTouch"].includes(key)) return "contentNavigation";
  if (/^(hero|creativeNote|exploreWork|designApproach|visualIdentity|digitalDesign|creativeDirection|printEditorial|graphicDesign|motionGraphics|webDevelopment|videoEditing|socialMediaDesign)/.test(key)) return "contentHome";
  if (/^(selectedProjects|workTitle|projectsDescription|projectLoading|projectNotConfigured|noProjects|projectLoadError|projectPreview|viewProject|source)/.test(key)) return "contentWork";
  if (/^(about|curiosity|meetsCraft|projectMind)/.test(key)) return "contentAbout";
  if (/^(services|brandArt|brandService|digitalService|ideas$|inPrint|printService)/.test(key)) return "contentServices";
  if (/^skills/.test(key) || key === "designTools") return "contentSkills";
  if (/^(journey|listen|explore|refine|deliver)/.test(key)) return "contentJourney";
  if (/^(contact|messageWhatsApp)/.test(key)) return "contentContact";
  if (/^(downloadCV|footer|socialMedia|whatsapp|email|instagram|facebook|youtube|behance|linkedin|copyright|backToTop)/.test(key)) return "contentFooter";
  return "contentOther";
}

function humanizeSiteKey(key) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function createSiteCopyField(key) {
  const field = document.createElement("div");
  field.className = "site-copy-field";
  field.dataset.copySearch = `${key} ${window.portfolioTranslations.en[key]} ${window.portfolioTranslations.ar[key]}`.toLowerCase();

  const labelText = humanizeSiteKey(key);
  const isLongText = /(Description|Paragraph|Intro|Slogan|Note|metaDescription)$/i.test(key);
  const createInput = (language) => {
    const id = `site-copy-${language}-${key}`;
    const label = document.createElement("label");
    label.htmlFor = id;
    label.dataset.copyLanguage = language;
    label.dataset.copyLabel = labelText;

    const input = isLongText ? document.createElement("textarea") : document.createElement("input");
    input.id = id;
    input.dataset.copyKey = key;
    input.dataset.copyLanguage = language;
    input.value = siteContentState.translations[language][key] || "";
    if (input instanceof HTMLTextAreaElement) input.rows = 2;
    else input.type = "text";
    if (language === "ar") input.dir = "rtl";
    field.append(label, input);
  };

  createInput("en");
  createInput("ar");
  return field;
}

function createSiteSkillRow(skill = {}) {
  const row = document.createElement("div");
  row.className = "site-skill-row";

  for (const [field, key] of [
    ["name", "skillName"],
    ["name_ar", "skillNameArabic"],
    ["icon_url", "skillIconUrl"]
  ]) {
    const wrapper = document.createElement("div");
    wrapper.className = "form-field";
    const id = `site-skill-${field}-${Math.random().toString(36).slice(2, 9)}`;
    const label = document.createElement("label");
    label.htmlFor = id;
    label.dataset.adminI18n = key;
    const input = document.createElement("input");
    input.id = id;
    input.dataset.skillField = field;
    input.value = skill[field] || "";
    if (field === "name_ar") input.dir = "rtl";
    if (field === "icon_url") input.placeholder = "imgs/toolkit/icon.svg";
    wrapper.append(label, input);
    row.append(wrapper);
  }

  const removeButton = document.createElement("button");
  removeButton.className = "button button-danger";
  removeButton.type = "button";
  removeButton.dataset.adminI18n = "removeSkill";
  removeButton.addEventListener("click", () => row.remove());
  row.append(removeButton);
  return row;
}

function renderSiteContentEditor() {
  siteContentForm.hidden = false;
  document.getElementById("site-brand-first").value = siteContentState.brand.first || "";
  document.getElementById("site-brand-last").value = siteContentState.brand.last || "";
  brandImageUrlInput.value = siteContentState.media.brandImage || "";
  setBrandImagePreview(siteContentState.media.brandImage || "");
  setBrandImageUploadStatus(siteContentState.media.brandImage ? "brandImageCurrent" : "");
  const mediaFields = {
    "site-hero-image": siteContentState.media.heroImage,
    "site-about-image": siteContentState.media.aboutImage,
    "site-cv-url": siteContentState.media.cvUrl
  };
  Object.entries(mediaFields).forEach(([id, value]) => {
    document.getElementById(id).value = value || "";
  });
  const cvLink = document.getElementById("current-cv-link");
  cvLink.href = siteContentState.media.cvUrl || "#";
  cvLink.hidden = !siteContentState.media.cvUrl;

  const siteLinks = [
    ["whatsapp", "whatsappLink"],
    ["email", "emailLink"],
    ["instagram", "instagramLink"],
    ["facebook", "facebookLink"],
    ["youtube", "youtubeLink"],
    ["behance", "behanceLink"],
    ["linkedin", "linkedinLink"]
  ];
  siteLinksFields.replaceChildren(...siteLinks.map(([key, labelKey]) => {
    const wrapper = document.createElement("div");
    wrapper.className = "form-field";
    const id = `site-link-${key}`;
    const label = document.createElement("label");
    label.htmlFor = id;
    label.dataset.adminI18n = labelKey;
    const input = document.createElement("input");
    input.id = id;
    input.dataset.siteLinkField = key;
    input.type = "text";
    input.inputMode = "url";
    input.value = siteContentState.links[key] || "";
    wrapper.append(label, input);
    return wrapper;
  }));

  siteSkillsEditor.replaceChildren(...siteContentState.skills.map(createSiteSkillRow));

  const groups = new Map();
  Object.keys(window.portfolioTranslations.en).forEach((key) => {
    const group = getCopyGroup(key);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(createSiteCopyField(key));
  });

  siteCopyGroups.replaceChildren(...Array.from(groups, ([groupKey, fields]) => {
    const details = document.createElement("details");
    details.className = "site-copy-group";
    details.dataset.copyGroup = groupKey;
    const summary = document.createElement("summary");
    summary.dataset.adminI18n = groupKey;
    const content = document.createElement("div");
    content.className = "site-copy-grid";
    content.append(...fields);
    details.append(summary, content);
    return details;
  }));

  applyAdminLanguage(currentLanguage);
}

function safeSiteAsset(value, fieldKey, mediaType) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") {
      throw new AdminValidationError("httpsRequired", { fieldKey });
    }
    if (mediaType === "pdf" && !url.pathname.toLowerCase().endsWith(".pdf")) {
      throw new AdminValidationError("invalidMediaPath", { fieldKey });
    }
    return url.href;
  } catch (error) {
    if (error instanceof AdminValidationError) throw error;
  }

  const allowedExtension = mediaType === "pdf"
    ? /\.pdf$/i
    : /\.(png|jpe?g|gif|webp|svg)$/i;
  if (
    !/^(?:imgs|documents)\//.test(trimmed) ||
    trimmed.includes("..") ||
    trimmed.includes("\\") ||
    !/^[A-Za-z0-9._/%-]+$/.test(trimmed) ||
    !allowedExtension.test(trimmed)
  ) {
    throw new AdminValidationError("invalidMediaPath", { fieldKey });
  }
  return trimmed;
}

function createUploadSuffix() {
  return window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getImageUploadDetails(file) {
  const extension = file.name.toLowerCase().split(".").pop();
  const expectedMimeType = brandImageMimeTypes[extension];
  const mimeType = file.type === "image/jpg" ? "image/jpeg" : file.type || expectedMimeType;
  if (!expectedMimeType || mimeType !== expectedMimeType) return null;
  return { extension: extension === "jpeg" ? "jpg" : extension, mimeType };
}

function setProjectImagePreview(source) {
  if (!source) {
    projectImagePreview.hidden = true;
    projectImagePreviewImage.removeAttribute("src");
    return;
  }
  projectImagePreviewImage.src = source;
  projectImagePreview.hidden = false;
}

function setProjectImageUploadStatus(key, params = {}, isError = false) {
  projectImageUploadMessageKey = key;
  projectImageUploadMessageParams = params;
  projectImageUploadMessageIsError = isError;
  projectImageUploadStatus.textContent = key ? translate(key, params) : "";
  projectImageUploadStatus.classList.toggle("is-error", isError);
}

function refreshProjectImageUploadStatus() {
  projectImageUploadStatus.textContent = projectImageUploadMessageKey
    ? translate(projectImageUploadMessageKey, projectImageUploadMessageParams)
    : "";
  projectImageUploadStatus.classList.toggle("is-error", projectImageUploadMessageIsError);
}

function clearPendingProjectImage() {
  pendingProjectImageFile = null;
  projectImageFileInput.value = "";
  if (projectImagePreviewObjectUrl) {
    URL.revokeObjectURL(projectImagePreviewObjectUrl);
    projectImagePreviewObjectUrl = null;
  }
  setProjectImagePreview("");
  setProjectImageUploadStatus("");
}

function selectProjectImageFile(file) {
  if (!file) return;
  const imageDetails = getImageUploadDetails(file);
  if (!imageDetails || file.size > maxProjectImageSize) {
    clearPendingProjectImage();
    setProjectImageUploadStatus("invalidCoverImage", {}, true);
    return;
  }

  if (projectImagePreviewObjectUrl) URL.revokeObjectURL(projectImagePreviewObjectUrl);
  pendingProjectImageFile = file;
  projectImagePreviewObjectUrl = URL.createObjectURL(file);
  projectImageUrlInput.value = "";
  setProjectImagePreview(projectImagePreviewObjectUrl);
  setProjectImageUploadStatus("coverImageSelected", { file: file.name });
}

async function convertBrandImageToPng(file) {
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await new Promise((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not decode the selected image."));
      element.src = objectUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare the image.");
    context.drawImage(image, 0, 0);

    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error("Could not convert the selected image."));
      }, "image/png");
    });
    return new File([blob], "profile-photo.png", { type: "image/png" });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function setBrandImagePreview(source) {
  if (!source) {
    brandImagePreview.hidden = true;
    brandImagePreviewImage.removeAttribute("src");
    return;
  }
  brandImagePreviewImage.src = source;
  brandImagePreview.hidden = false;
}

function setBrandImageUploadStatus(key, params = {}, isError = false) {
  brandImageUploadMessageKey = key;
  brandImageUploadMessageParams = params;
  brandImageUploadMessageIsError = isError;
  brandImageUploadStatus.textContent = key ? translate(key, params) : "";
  brandImageUploadStatus.classList.toggle("is-error", isError);
}

function refreshBrandImageUploadStatus() {
  brandImageUploadStatus.textContent = brandImageUploadMessageKey
    ? translate(brandImageUploadMessageKey, brandImageUploadMessageParams)
    : "";
  brandImageUploadStatus.classList.toggle("is-error", brandImageUploadMessageIsError);
}

function clearPendingBrandImage() {
  pendingBrandImageFile = null;
  brandImageFileInput.value = "";
  if (brandImagePreviewObjectUrl) {
    URL.revokeObjectURL(brandImagePreviewObjectUrl);
    brandImagePreviewObjectUrl = null;
  }
  setBrandImageUploadStatus("");
}

function selectBrandImageFile(file) {
  if (!file) return;
  const imageDetails = getImageUploadDetails(file);
  if (!imageDetails || file.size > maxBrandImageSize) {
    clearPendingBrandImage();
    setBrandImagePreview(siteContentState?.media.brandImage || "");
    setBrandImageUploadStatus("invalidBrandImage", {}, true);
    return;
  }

  if (brandImagePreviewObjectUrl) URL.revokeObjectURL(brandImagePreviewObjectUrl);
  pendingBrandImageFile = file;
  brandImagePreviewObjectUrl = URL.createObjectURL(file);
  setBrandImagePreview(brandImagePreviewObjectUrl);
  setBrandImageUploadStatus("brandImageSelected", { file: file.name });
}

function getStoredBrandImagePath(value) {
  if (!value || !window.PORTFOLIO_SUPABASE?.url) return null;
  try {
    const url = new URL(value);
    const projectUrl = new URL(window.PORTFOLIO_SUPABASE.url);
    const bucketPrefix = "/storage/v1/object/public/portfolio-assets/";
    if (url.origin !== projectUrl.origin || !url.pathname.startsWith(bucketPrefix)) return null;
    const path = url.pathname.slice(bucketPrefix.length);
    return path.startsWith("brand/") ? path : null;
  } catch {
    return null;
  }
}

function safeSiteLink(value, fieldKey) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const address = fieldKey === "emailLink" && !trimmed.startsWith("mailto:")
    ? `mailto:${trimmed}`
    : trimmed;

  try {
    const url = new URL(address);
    const validProtocol = fieldKey === "emailLink"
      ? url.protocol === "mailto:"
      : url.protocol === "https:";
    if (!validProtocol) throw new Error("Unsupported link protocol");
    return url.href;
  } catch {
    throw new AdminValidationError("invalidUrl", { fieldKey });
  }
}

async function loadSiteContent() {
  try {
    const { data, error } = await supabaseClient
      .from("portfolio_content")
      .select("value")
      .eq("key", "main")
      .maybeSingle();
    if (error) throw error;

    siteContentState = mergeAdminSiteContent(data?.value);
    renderSiteContentEditor();
    siteContentStatus.textContent = "";
    siteContentStatus.classList.remove("is-error");
  } catch (error) {
    console.error("Could not load website settings:", error);
    const missingTable = error.code === "42P01" || error.code === "PGRST205";
    siteContentStatus.textContent = missingTable
      ? translate("schemaUpdateRequired")
      : translate("siteContentLoadFailed", { error: error.message || translate("unknownError") });
    siteContentStatus.classList.add("is-error");
  }
}

function applyDynamicAdminTranslations() {
  siteContentForm.querySelectorAll("[data-admin-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.adminI18n);
  });
  siteContentForm.querySelectorAll("[data-copy-language]").forEach((label) => {
    const language = label.dataset.copyLanguage === "en" ? "englishText" : "arabicText";
    label.textContent = `${translate(language)} · ${label.dataset.copyLabel}`;
  });
  refreshBrandImageUploadStatus();
}

async function saveSiteContent(event) {
  event.preventDefault();
  if (!siteContentState) return;
  siteContentSaveButton.disabled = true;
  siteContentSaveButton.textContent = translate("savingSiteContent");
  setMessage("");
  siteContentStatus.textContent = "";
  siteContentStatus.classList.remove("is-error");
  let uploadedBrandImagePath = null;
  let uploadedCvPath = null;
  const brandImageFile = pendingBrandImageFile;
  const previousBrandImageUrl = siteContentState.media.brandImage;

  try {
    const nextContent = {
      translations: { en: {}, ar: {} },
      brand: {
        first: document.getElementById("site-brand-first").value.trim(),
        last: document.getElementById("site-brand-last").value.trim()
      },
      media: {
        brandImage: brandImageFile
          ? null
          : safeSiteAsset(brandImageUrlInput.value, "brandImageUrl", "image"),
        heroImage: safeSiteAsset(document.getElementById("site-hero-image").value, "heroImageUrl", "image"),
        aboutImage: safeSiteAsset(document.getElementById("site-about-image").value, "aboutImageUrl", "image"),
        cvUrl: safeSiteAsset(document.getElementById("site-cv-url").value, "cvUrl", "pdf")
      },
      links: {},
      skills: []
    };

    siteContentForm.querySelectorAll("[data-copy-key]").forEach((input) => {
      nextContent.translations[input.dataset.copyLanguage][input.dataset.copyKey] = input.value.trim();
    });

    siteContentForm.querySelectorAll("[data-site-link-field]").forEach((input) => {
      nextContent.links[input.dataset.siteLinkField] = safeSiteLink(input.value, `${input.dataset.siteLinkField}Link`);
    });

    siteSkillsEditor.querySelectorAll(".site-skill-row").forEach((row) => {
      const skill = {};
      row.querySelectorAll("[data-skill-field]").forEach((input) => {
        skill[input.dataset.skillField] = input.value.trim();
      });
      if (!skill.name) throw new AdminValidationError("skillNameRequired");
      skill.name_ar = skill.name_ar || null;
      skill.icon_url = safeSiteAsset(skill.icon_url || "", "skillIconUrl", "image");
      nextContent.skills.push(skill);
    });

    if (brandImageFile) {
      const imageDetails = getImageUploadDetails(brandImageFile);
      if (!imageDetails || brandImageFile.size > maxBrandImageSize) {
        throw new AdminValidationError("invalidBrandImage");
      }

      let uploadFile = brandImageFile;
      let uploadDetails = imageDetails;
      let filePath = `brand/${createUploadSuffix()}.${uploadDetails.extension}`;
      let { error: uploadError } = await supabaseClient
        .storage
        .from("portfolio-assets")
        .upload(filePath, uploadFile, { contentType: uploadDetails.mimeType, upsert: false });

      if (uploadError && /mime type .* is not supported/i.test(uploadError.message || "")) {
        uploadFile = await convertBrandImageToPng(brandImageFile);
        uploadDetails = { extension: "png", mimeType: "image/png" };
        filePath = `brand/${createUploadSuffix()}.${uploadDetails.extension}`;
        ({ error: uploadError } = await supabaseClient
          .storage
          .from("portfolio-assets")
          .upload(filePath, uploadFile, { contentType: uploadDetails.mimeType, upsert: false }));
      }

      if (uploadError) {
        throw new AdminValidationError("brandImageUploadFailed", {
          error: uploadError.message || translate("unknownError")
        });
      }
      uploadedBrandImagePath = filePath;

      const publicUrl = supabaseClient.storage.from("portfolio-assets").getPublicUrl(filePath).data.publicUrl;
      if (!publicUrl) throw new AdminValidationError("brandImageUploadFailed", { error: translate("unknownError") });
      nextContent.media.brandImage = safeSiteAsset(publicUrl, "brandImageUrl", "image");
    }

    const cvFile = document.getElementById("site-cv-file").files[0];
    if (cvFile) {
      if (
        !cvFile.name.toLowerCase().endsWith(".pdf") ||
        (cvFile.type && cvFile.type !== "application/pdf") ||
        cvFile.size > 15 * 1024 * 1024
      ) {
        throw new AdminValidationError("invalidCV");
      }

      const filePath = `cv/${createUploadSuffix()}.pdf`;
      const { error: uploadError } = await supabaseClient
        .storage
        .from("portfolio-assets")
        .upload(filePath, cvFile, { contentType: "application/pdf", upsert: false });
      if (uploadError) {
        throw new AdminValidationError("cvUploadFailed", { error: uploadError.message || translate("unknownError") });
      }
      uploadedCvPath = filePath;

      const publicUrl = supabaseClient.storage.from("portfolio-assets").getPublicUrl(filePath).data.publicUrl;
      if (!publicUrl) throw new AdminValidationError("cvUploadFailed", { error: translate("unknownError") });
      nextContent.media.cvUrl = publicUrl;
    }

    const { error } = await supabaseClient
      .from("portfolio_content")
      .upsert({ key: "main", value: nextContent }, { onConflict: "key" });
    if (error) throw error;

    const newBrandImagePath = uploadedBrandImagePath;
    const previousBrandImagePath = getStoredBrandImagePath(previousBrandImageUrl);
    uploadedBrandImagePath = null;
    uploadedCvPath = null;
    siteContentState = nextContent;
    document.getElementById("site-cv-url").value = nextContent.media.cvUrl || "";
    document.getElementById("site-cv-file").value = "";
    clearPendingBrandImage();
    renderSiteContentEditor();
    let brandImageCleanupFailed = false;
    if (
      previousBrandImagePath &&
      previousBrandImagePath !== newBrandImagePath &&
      nextContent.media.brandImage !== previousBrandImageUrl
    ) {
      try {
        const { error: cleanupError } = await supabaseClient.storage
          .from("portfolio-assets")
          .remove([previousBrandImagePath]);
        if (cleanupError) {
          console.error("Could not remove the previous profile photo:", cleanupError);
          brandImageCleanupFailed = true;
        }
      } catch (cleanupError) {
        console.error("Could not remove the previous profile photo:", cleanupError);
        brandImageCleanupFailed = true;
      }
    }
    siteContentStatus.textContent = brandImageCleanupFailed
      ? translate("brandImageCleanupFailed")
      : translate("siteContentSaved");
    siteContentStatus.classList.toggle("is-error", brandImageCleanupFailed);
  } catch (error) {
    console.error("Could not save website content:", error);
    if (uploadedBrandImagePath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage
          .from("portfolio-assets")
          .remove([uploadedBrandImagePath]);
        if (cleanupError) console.error("Could not remove the unused uploaded profile photo:", cleanupError);
      } catch (cleanupError) {
        console.error("Could not remove the unused uploaded profile photo:", cleanupError);
      }
    }
    if (uploadedCvPath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage
          .from("portfolio-assets")
          .remove([uploadedCvPath]);
        if (cleanupError) console.error("Could not remove the unused uploaded CV:", cleanupError);
      } catch (cleanupError) {
        console.error("Could not remove the unused uploaded CV:", cleanupError);
      }
    }
    if (error instanceof AdminValidationError) {
      setMessage(error.translationKey, true, error.translationParams);
    } else {
      siteContentStatus.textContent = translate("siteContentSaveFailed", {
        error: error.message || translate("unknownError")
      });
      siteContentStatus.classList.add("is-error");
    }
  } finally {
    siteContentSaveButton.disabled = false;
    siteContentSaveButton.textContent = translate("saveSiteContent");
  }
}

function applyAdminLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = translate("pageTitle");

  document.querySelectorAll("[data-admin-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.adminI18n);
  });
  document.querySelectorAll("[data-admin-i18n-placeholder]").forEach((element) => {
    element.placeholder = translate(element.dataset.adminI18nPlaceholder);
  });
  document.querySelectorAll("[data-admin-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.adminI18nAria));
  });
  applyAdminTheme(currentTheme);
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.adminLanguage === language));
  });

  document.getElementById("form-title").textContent = translate(editingId ? "editProject" : "addProject");
  setFormBusy(saveButton.disabled);
  if (currentMessage) renderMessage();
  renderProjectListStatus();
  renderAdminProjects();
  refreshProjectImageUploadStatus();
  applyDynamicAdminTranslations();
}

function readSavedLanguage() {
  try {
    return window.localStorage.getItem("portfolio-language") === "ar" ? "ar" : "en";
  } catch (error) {
    console.error("Could not read the portfolio language preference:", error);
    return "en";
  }
}

function saveLanguage(language) {
  try {
    window.localStorage.setItem("portfolio-language", language);
  } catch (error) {
    console.error("Could not save the portfolio language preference:", error);
  }
}

function readSavedTheme() {
  try {
    return window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not read the portfolio theme preference:", error);
    return "light";
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    console.error("Could not save the portfolio theme preference:", error);
  }
}

function applyAdminTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.setAttribute("aria-label", translate(theme === "light" ? "switchToDark" : "switchToLight"));
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#171819" : "#f8f6f2");
}

class AdminValidationError extends Error {
  constructor(key, params) {
    super(key);
    this.translationKey = key;
    this.translationParams = params;
  }
}

function setFormBusy(isBusy) {
  saveButton.disabled = isBusy;
  saveButton.textContent = translate(isBusy ? "saving" : editingId ? "updateProject" : "saveProject");
}

function resetProjectForm() {
  projectForm.reset();
  clearPendingProjectImage();
  document.getElementById("project-order").value = "0";
  editingId = null;
  document.getElementById("project-id").value = "";
  document.getElementById("form-title").textContent = translate("addProject");
  cancelEditButton.hidden = true;
  setFormBusy(false);
}

function safeExternalUrl(value, fieldName) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  let url;
  try {
    url = new URL(trimmed);
  } catch {
    throw new AdminValidationError("invalidUrl", { fieldKey: fieldName });
  }

  if (url.protocol !== "https:") {
    throw new AdminValidationError("httpsRequired", { fieldKey: fieldName });
  }

  return url.href;
}

function safeMediaUrl(value, fieldName, mediaType) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  let url;
  try {
    url = new URL(trimmed);
    if (url.protocol !== "https:") {
      throw new AdminValidationError("httpsRequired", { fieldKey: fieldName });
    }
    return url.href;
  } catch (error) {
    if (error instanceof AdminValidationError) throw error;
  }

  const isVideo = mediaType === "video";
  const validExtension = isVideo ? /\.(mp4|webm)$/i : /\.(png|jpe?g|gif|webp)$/i;
  if (
    !trimmed.startsWith("imgs/portfolio/") ||
    trimmed.includes("..") ||
    trimmed.includes("\\") ||
    !validExtension.test(trimmed) ||
    !/^[A-Za-z0-9._/-]+$/.test(trimmed)
  ) {
    throw new AdminValidationError("invalidMediaPath", { fieldKey: fieldName });
  }
  return trimmed;
}

function createAdminProject(project) {
  const row = document.createElement("article");
  row.className = "admin-project-row";

  const previewUrl = project.image_url || project.poster_url;
  if (previewUrl) {
    const preview = document.createElement("img");
    preview.className = "admin-project-preview";
    preview.src = previewUrl;
    preview.alt = "";
    preview.loading = "lazy";
    preview.addEventListener("error", () => preview.remove(), { once: true });
    row.append(preview);
  } else if (project.video_url) {
    const videoLabel = document.createElement("span");
    videoLabel.className = "admin-project-video-label";
    videoLabel.textContent = "▶";
    videoLabel.setAttribute("aria-hidden", "true");
    row.append(videoLabel);
  }

  const details = document.createElement("div");
  details.className = "admin-project-details";

  const title = document.createElement("h4");
  title.textContent = project.title_ar && currentLanguage === "ar" ? project.title_ar : project.title;

  const info = document.createElement("p");
  const category = project.category_ar && currentLanguage === "ar" ? project.category_ar : project.category;
  info.textContent = `${category} · ${translate(project.is_published ? "published" : "draft")}`;

  details.append(title, info);

  const actions = document.createElement("div");
  actions.className = "admin-project-actions";

  const editButton = document.createElement("button");
  editButton.className = "button button-outline";
  editButton.type = "button";
  editButton.textContent = translate("edit");
  editButton.addEventListener("click", () => startEditing(project));

  const visibilityButton = document.createElement("button");
  visibilityButton.className = "button button-outline";
  visibilityButton.type = "button";
  visibilityButton.textContent = translate(project.is_published ? "hideProject" : "publishFromList");
  visibilityButton.addEventListener("click", () => toggleProjectVisibility(project, visibilityButton));

  const deleteButton = document.createElement("button");
  deleteButton.className = "button button-danger";
  deleteButton.type = "button";
  deleteButton.textContent = translate("delete");
  deleteButton.addEventListener("click", () => deleteProject(project));

  actions.append(visibilityButton, editButton, deleteButton);
  row.append(details, actions);
  return row;
}

async function toggleProjectVisibility(project, button) {
  button.disabled = true;
  try {
    const { error } = await supabaseClient
      .from("projects")
      .update({ is_published: !project.is_published })
      .eq("id", project.id);
    if (error) throw error;

    setMessage("projectVisibilityUpdated");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not update project visibility:", error);
    setError(error, "saveProjectFailed");
    button.disabled = false;
  }
}

async function loadAdminProjects() {
  setProjectListStatus("loadingProjects");

  try {
    const { data, error } = await supabaseClient
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) throw error;

    adminProjects = data;
    renderAdminProjects();
    setProjectListStatus(data.length ? "" : "noProjects");

    const { data: setting, error: settingsError } = await supabaseClient
      .from("portfolio_settings")
      .select("value")
      .eq("key", "legacy-projects-imported")
      .maybeSingle();
    if (settingsError) throw settingsError;
    importProjectsButton.hidden = setting?.value === true;
  } catch (error) {
    console.error("Could not load admin projects:", error);
    const schemaMissing = error.code === "42P01" || error.code === "42703" || error.code === "PGRST204" || error.code === "PGRST205";
    if (schemaMissing) {
      setProjectListStatus("schemaUpdateRequired");
      importProjectsButton.hidden = false;
    } else {
      setProjectListStatus("loadProjectsFailed", { error: error.message || translate("unknownError") });
    }
  }
}

async function importLegacyProjects() {
  if (!Array.isArray(window.portfolioFeaturedProjects)) {
    setMessage("schemaUpdateRequired", true);
    return;
  }
  if (!window.confirm(translate("importExistingConfirm"))) return;

  importProjectsButton.disabled = true;
  importProjectsButton.textContent = translate("importingProjects");
  setMessage("");

  try {
    const projects = window.portfolioFeaturedProjects.map((project, index) => {
      const mediaPath = project.image_url || project.video_url;
      return {
        title: project.title.en,
        title_ar: project.title.ar || null,
        category: project.category.en,
        category_ar: project.category.ar || null,
        description: project.description.en,
        description_ar: project.description.ar || null,
        image_url: project.image_url || null,
        video_url: project.video_url || null,
        poster_url: project.poster_url || null,
        project_url: null,
        source_url: null,
        sort_order: (index + 1) * 10,
        is_featured: true,
        is_published: true,
        legacy_key: `featured:${mediaPath}`
      };
    });

    const { error: importError } = await supabaseClient
      .from("projects")
      .upsert(projects, { onConflict: "legacy_key", ignoreDuplicates: true });
    if (importError) throw importError;

    const { error: settingsError } = await supabaseClient
      .from("portfolio_settings")
      .upsert({ key: "legacy-projects-imported", value: true }, { onConflict: "key" });
    if (settingsError) throw settingsError;

    setMessage("importedProjects");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not import existing portfolio projects:", error);
    if (error.code === "42P01" || error.code === "42703" || error.code === "23514" || error.code === "PGRST204" || error.code === "PGRST205") {
      setMessage("schemaUpdateRequired", true);
    } else {
      setError(error, "saveProjectFailed");
    }
  } finally {
    importProjectsButton.disabled = false;
    importProjectsButton.textContent = translate("importExistingProjects");
  }
}

function startEditing(project) {
  clearPendingProjectImage();
  editingId = project.id;
  document.getElementById("project-id").value = project.id;
  document.getElementById("project-title").value = project.title;
  document.getElementById("project-title-ar").value = project.title_ar || "";
  document.getElementById("project-category").value = project.category;
  document.getElementById("project-category-ar").value = project.category_ar || "";
  document.getElementById("project-description").value = project.description;
  document.getElementById("project-description-ar").value = project.description_ar || "";
  document.getElementById("project-image").value = project.image_url || "";
  document.getElementById("project-video").value = project.video_url || "";
  document.getElementById("project-poster").value = project.poster_url || "";
  document.getElementById("project-link").value = project.project_url || "";
  document.getElementById("source-link").value = project.source_url || "";
  document.getElementById("project-order").value = String(project.sort_order);
  document.getElementById("project-published").checked = project.is_published;
  document.getElementById("form-title").textContent = translate("editProject");
  cancelEditButton.hidden = false;
  setFormBusy(false);
  document.getElementById("form-title").scrollIntoView({ behavior: "smooth", block: "center" });
}

async function deleteProject(project) {
  if (!window.confirm(translate("deleteConfirm", { title: project.title }))) return;

  setMessage("");
  try {
    const { error } = await supabaseClient.from("projects").delete().eq("id", project.id);
    if (error) throw error;

    if (editingId === project.id) resetProjectForm();
    setMessage("projectDeleted");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not delete portfolio project:", error);
    setError(error, "couldNotDeleteProject");
  }
}

async function verifyAdministrator(user) {
  if (!user) {
    loginForm.hidden = false;
    dashboard.hidden = true;
    return false;
  }

  const { data, error } = await supabaseClient.rpc("is_site_admin");
  if (error) throw error;

  if (data !== true) {
    await supabaseClient.auth.signOut();
    loginForm.hidden = false;
    dashboard.hidden = true;
    setMessage("noAdminAccess", true);
    return false;
  }

  loginForm.hidden = true;
  dashboard.hidden = false;
  await Promise.all([loadAdminProjects(), loadSiteContent()]);
  return true;
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setMessage("");

  try {
    if (!clientState.isConfigured()) {
      setMessage("configureBeforeSignIn", true);
      return;
    }

    supabaseClient = clientState.getClient();
    const formData = new FormData(loginForm);
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: formData.get("email"),
      password: formData.get("password")
    });

    if (error) throw error;
    await verifyAdministrator(data.user);
  } catch (error) {
    console.error("Administrator sign-in failed:", error);
    setError(error, "signInFailed");
  }
});

document.getElementById("request-password-reset").addEventListener("click", async () => {
  setMessage("");

  try {
    if (!clientState.isConfigured()) {
      setMessage("configureBeforePasswordReset", true);
      return;
    }

    supabaseClient = clientState.getClient();
    const email = document.getElementById("email").value.trim();
    if (!email) {
      document.getElementById("email").focus();
      setMessage("enterEmail", true);
      return;
    }

    const redirectTo = new URL("reset-password.html", window.location.href).href;
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;

    setMessage("passwordResetSent");
  } catch (error) {
    console.error("Could not request a password reset:", error);
    setError(error, "passwordResetFailed");
  }
});

projectForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setMessage("");
  setFormBusy(true);
  const projectImageFile = pendingProjectImageFile;
  let uploadedProjectImagePath = null;

  try {
    const formData = new FormData(projectForm);
    const project = {
      title: formData.get("title").trim(),
      title_ar: formData.get("title_ar").trim() || null,
      category: formData.get("category").trim(),
      category_ar: formData.get("category_ar").trim() || null,
      description: formData.get("description").trim(),
      description_ar: formData.get("description_ar").trim() || null,
      image_url: projectImageFile ? null : safeMediaUrl(formData.get("image_url"), "coverImageUrl", "image"),
      video_url: safeMediaUrl(formData.get("video_url"), "videoUrl", "video"),
      poster_url: safeMediaUrl(formData.get("poster_url"), "videoPosterUrl", "image"),
      project_url: safeExternalUrl(formData.get("project_url"), "projectUrl"),
      source_url: safeExternalUrl(formData.get("source_url"), "sourceUrl"),
      sort_order: Number.parseInt(formData.get("sort_order"), 10) || 0,
      is_published: formData.get("is_published") === "on"
    };

    if (projectImageFile) {
      const imageDetails = getImageUploadDetails(projectImageFile);
      if (!imageDetails || projectImageFile.size > maxProjectImageSize) {
        throw new AdminValidationError("invalidCoverImage");
      }

      const filePath = `projects/${createUploadSuffix()}.${imageDetails.extension}`;
      const { error: uploadError } = await supabaseClient
        .storage
        .from("portfolio-assets")
        .upload(filePath, projectImageFile, { contentType: imageDetails.mimeType, upsert: false });
      if (uploadError) {
        throw new AdminValidationError("coverImageUploadFailed", {
          error: uploadError.message || translate("unknownError")
        });
      }
      uploadedProjectImagePath = filePath;

      const publicUrl = supabaseClient.storage.from("portfolio-assets").getPublicUrl(filePath).data.publicUrl;
      if (!publicUrl) {
        throw new AdminValidationError("coverImageUploadFailed", { error: translate("unknownError") });
      }
      project.image_url = safeMediaUrl(publicUrl, "coverImageUrl", "image");
    }

    const result = editingId
      ? await supabaseClient.from("projects").update(project).eq("id", editingId)
      : await supabaseClient.from("projects").insert(project);

    if (result.error) throw result.error;

    uploadedProjectImagePath = null;
    resetProjectForm();
    setMessage("projectSaved");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not save portfolio project:", error);
    let cleanupFailed = false;
    if (uploadedProjectImagePath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage
          .from("portfolio-assets")
          .remove([uploadedProjectImagePath]);
        if (cleanupError) {
          console.error("Could not remove the unused uploaded cover image:", cleanupError);
          cleanupFailed = true;
        }
      } catch (cleanupError) {
        console.error("Could not remove the unused uploaded cover image:", cleanupError);
        cleanupFailed = true;
      }
    }
    if (cleanupFailed) {
      setMessage("coverImageCleanupFailed", true, { error: error.message || translate("unknownError") });
    } else {
      setError(error, "saveProjectFailed");
    }
    setFormBusy(false);
  }
});

cancelEditButton.addEventListener("click", resetProjectForm);
importProjectsButton.addEventListener("click", importLegacyProjects);
document.getElementById("add-site-skill").addEventListener("click", () => {
  siteSkillsEditor.append(createSiteSkillRow());
  applyDynamicAdminTranslations();
});
document.getElementById("site-copy-search").addEventListener("input", (event) => {
  const search = event.target.value.trim().toLowerCase();
  siteCopyGroups.querySelectorAll(".site-copy-group").forEach((group) => {
    let visibleFields = 0;
    group.querySelectorAll(".site-copy-field").forEach((field) => {
      const visible = !search || field.dataset.copySearch.includes(search);
      field.hidden = !visible;
      if (visible) visibleFields += 1;
    });
    group.hidden = visibleFields === 0;
    if (search && visibleFields > 0) group.open = true;
  });
});
siteContentForm.addEventListener("submit", saveSiteContent);
projectImageFileInput.addEventListener("change", () => {
  selectProjectImageFile(projectImageFileInput.files[0]);
});
projectImageUrlInput.addEventListener("input", () => {
  if (pendingProjectImageFile && projectImageUrlInput.value.trim()) {
    clearPendingProjectImage();
  } else if (projectImageUrlInput.value.trim()) {
    setProjectImagePreview("");
    setProjectImageUploadStatus("");
  }
});
projectImageDropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  projectImageDropzone.classList.add("is-dragging");
});
projectImageDropzone.addEventListener("dragleave", (event) => {
  if (!projectImageDropzone.contains(event.relatedTarget)) {
    projectImageDropzone.classList.remove("is-dragging");
  }
});
projectImageDropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  projectImageDropzone.classList.remove("is-dragging");
  selectProjectImageFile(event.dataTransfer?.files[0]);
});
brandImageFileInput.addEventListener("change", () => {
  selectBrandImageFile(brandImageFileInput.files[0]);
});
brandImageUrlInput.addEventListener("input", () => {
  if (pendingBrandImageFile && brandImageUrlInput.value.trim()) {
    clearPendingBrandImage();
  }
  if (brandImageUrlInput.value.trim() !== (siteContentState?.media.brandImage || "")) {
    setBrandImagePreview("");
    setBrandImageUploadStatus("");
  }
});
clearBrandImageButton.addEventListener("click", () => {
  brandImageUrlInput.value = "";
  clearPendingBrandImage();
  setBrandImagePreview("");
  setBrandImageUploadStatus("brandImageRemoved");
});
brandImageDropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  brandImageDropzone.classList.add("is-dragging");
});
brandImageDropzone.addEventListener("dragleave", (event) => {
  if (!brandImageDropzone.contains(event.relatedTarget)) {
    brandImageDropzone.classList.remove("is-dragging");
  }
});
brandImageDropzone.addEventListener("drop", (event) => {
  event.preventDefault();
  brandImageDropzone.classList.remove("is-dragging");
  selectBrandImageFile(event.dataTransfer?.files[0]);
});

document.getElementById("sign-out").addEventListener("click", async () => {
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    loginForm.reset();
    loginForm.hidden = false;
    dashboard.hidden = true;
    resetProjectForm();
    setMessage("signedOut");
  } catch (error) {
    console.error("Could not sign out:", error);
    setError(error, "signOutFailed");
  }
});

async function initializeAdmin() {
  if (!clientState.isConfigured()) {
    setMessage("configureAdmin", true);
    return;
  }

  try {
    supabaseClient = clientState.getClient();
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session) await verifyAdministrator(data.session.user);
  } catch (error) {
    console.error("Could not initialize the admin dashboard:", error);
    setError(error, "initializeFailed");
  }
}

currentLanguage = readSavedLanguage();
currentTheme = readSavedTheme();
applyAdminLanguage(currentLanguage);

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.adminLanguage;
    saveLanguage(language);
    applyAdminLanguage(language);
  });
});

themeToggle.addEventListener("click", () => {
  const theme = currentTheme === "light" ? "dark" : "light";
  saveTheme(theme);
  applyAdminTheme(theme);
});

initializeAdmin();
