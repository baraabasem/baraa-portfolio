const loginForm = document.getElementById("login-form");
const dashboard = document.getElementById("admin-dashboard");
const message = document.getElementById("admin-message");
const projectForm = document.getElementById("project-form");
const projectList = document.getElementById("admin-project-list");
const projectListStatus = document.getElementById("project-list-status");
const saveButton = document.getElementById("save-project");
const cancelEditButton = document.getElementById("cancel-edit");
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
    category: "Category",
    categoryPlaceholder: "Brand identity",
    shortDescription: "Short description",
    coverImageUrl: "Cover image URL",
    optionalHttps: "(optional, HTTPS)",
    projectUrl: "Project URL",
    optional: "(optional)",
    sourceUrl: "Source URL",
    displayOrder: "Display order",
    publishProject: "Publish this project on my portfolio",
    saveProject: "Save project",
    cancelEdit: "Cancel edit",
    allProjects: "All projects",
    draftsDescription: "Drafts are only visible here. Published projects appear in the Work section.",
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
    category: "التصنيف",
    categoryPlaceholder: "هوية بصرية",
    shortDescription: "وصف مختصر",
    coverImageUrl: "رابط صورة الغلاف",
    optionalHttps: "(اختياري، HTTPS)",
    projectUrl: "رابط المشروع",
    optional: "(اختياري)",
    sourceUrl: "رابط المصدر",
    displayOrder: "ترتيب العرض",
    publishProject: "انشر هذا المشروع على معرضي",
    saveProject: "حفظ المشروع",
    cancelEdit: "إلغاء التعديل",
    allProjects: "كل المشاريع",
    draftsDescription: "المسودات تظهر هنا فقط، أما المشاريع المنشورة فتظهر في قسم الأعمال.",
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
  projectList.replaceChildren(...adminProjects.map(createAdminProject));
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

function createAdminProject(project) {
  const row = document.createElement("article");
  row.className = "admin-project-row";

  const details = document.createElement("div");
  details.className = "admin-project-details";

  const title = document.createElement("h4");
  title.textContent = project.title;

  const info = document.createElement("p");
  info.textContent = `${project.category} · ${translate(project.is_published ? "published" : "draft")}`;

  details.append(title, info);

  const actions = document.createElement("div");
  actions.className = "admin-project-actions";

  const editButton = document.createElement("button");
  editButton.className = "button button-outline";
  editButton.type = "button";
  editButton.textContent = translate("edit");
  editButton.addEventListener("click", () => startEditing(project));

  const deleteButton = document.createElement("button");
  deleteButton.className = "button button-danger";
  deleteButton.type = "button";
  deleteButton.textContent = translate("delete");
  deleteButton.addEventListener("click", () => deleteProject(project));

  actions.append(editButton, deleteButton);
  row.append(details, actions);
  return row;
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
  } catch (error) {
    console.error("Could not load admin projects:", error);
    setProjectListStatus("loadProjectsFailed", { error: error.message || translate("unknownError") });
  }
}

function startEditing(project) {
  editingId = project.id;
  document.getElementById("project-id").value = project.id;
  document.getElementById("project-title").value = project.title;
  document.getElementById("project-category").value = project.category;
  document.getElementById("project-description").value = project.description;
  document.getElementById("project-image").value = project.image_url || "";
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
  await loadAdminProjects();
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

  try {
    const formData = new FormData(projectForm);
    const project = {
      title: formData.get("title").trim(),
      category: formData.get("category").trim(),
      description: formData.get("description").trim(),
      image_url: safeExternalUrl(formData.get("image_url"), "coverImageUrl"),
      project_url: safeExternalUrl(formData.get("project_url"), "projectUrl"),
      source_url: safeExternalUrl(formData.get("source_url"), "sourceUrl"),
      sort_order: Number.parseInt(formData.get("sort_order"), 10) || 0,
      is_published: formData.get("is_published") === "on"
    };

    const result = editingId
      ? await supabaseClient.from("projects").update(project).eq("id", editingId)
      : await supabaseClient.from("projects").insert(project);

    if (result.error) throw result.error;

    resetProjectForm();
    setMessage("projectSaved");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not save portfolio project:", error);
    setError(error, "saveProjectFailed");
    setFormBusy(false);
  }
});

cancelEditButton.addEventListener("click", resetProjectForm);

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
