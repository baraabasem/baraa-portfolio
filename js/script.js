const menu = document.getElementById("menu");
const navigation = document.getElementById("primary-navigation");
const currentYear = document.getElementById("current-year");
const projectGrid = document.getElementById("project-grid");
const projectStatus = document.getElementById("project-status");
const themeToggle = document.getElementById("theme-toggle");
const languageButtons = document.querySelectorAll("[data-language]");
const translations = window.portfolioTranslations;

const featuredProjects = window.portfolioFeaturedProjects;

let currentLanguage = "en";
let currentTheme = "light";
let projectStatusKey = "projectLoading";
let displayedProjects = [];
let currentSiteContent = null;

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
  const dictionary = {
    ...translations[language],
    ...(currentSiteContent?.translations?.[language] || {})
  };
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

function getDefaultSiteContent() {
  const defaults = window.portfolioDefaultSiteContent;
  return {
    translations: {
      en: { ...translations.en },
      ar: { ...translations.ar }
    },
    brand: { ...defaults.brand },
    media: { ...defaults.media },
    links: { ...defaults.links },
    skills: defaults.skills.map((skill) => ({ ...skill }))
  };
}

function mergeSiteContent(savedContent) {
  const defaults = getDefaultSiteContent();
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

function safeSiteHref(value) {
  if (typeof value !== "string" || !value) return null;
  if (/^(?:imgs|documents)\/[A-Za-z0-9._/%-]+$/.test(value) && !value.includes("..")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "mailto:" ? url.href : null;
  } catch {
    return null;
  }
}

function applySiteContent() {
  if (!currentSiteContent) return;

  const { brand, media, links, skills } = currentSiteContent;
  document.querySelectorAll('[data-site-brand="first"]').forEach((element) => {
    element.textContent = brand.first || "";
  });
  document.querySelectorAll('[data-site-brand="last"]').forEach((element) => {
    element.textContent = brand.last || "";
  });
  document.querySelectorAll('[data-site-brand="full"]').forEach((element) => {
    element.textContent = [brand.first, brand.last].filter(Boolean).join(" ");
  });

  document.querySelectorAll("[data-site-image]").forEach((image) => {
    const url = safeSiteHref(media[image.dataset.siteImage]);
    const isBrandPhoto = image.classList.contains("brand-photo");
    const brandMark = isBrandPhoto ? image.closest(".brand-mark") : null;
    if (url) {
      if (isBrandPhoto) {
        image.hidden = false;
        brandMark.classList.add("has-photo");
        image.onerror = () => {
          image.hidden = true;
          brandMark.classList.remove("has-photo");
        };
      }
      image.src = url;
    } else {
      image.removeAttribute("src");
      if (isBrandPhoto) {
        image.hidden = true;
        image.onerror = null;
        brandMark.classList.remove("has-photo");
      }
    }
  });

  document.querySelectorAll("[data-site-link]").forEach((link) => {
    const key = link.dataset.siteLink;
    const value = key === "cv" ? media.cvUrl : links[key];
    const url = safeSiteHref(value);
    if (url) link.href = url;
    else link.removeAttribute("href");
  });

  if (Array.isArray(skills)) {
    const list = document.querySelector(".tool-list");
    if (!list) return;
    list.classList.remove("is-reveal-ready");
    list.replaceChildren(...skills.map((skill) => {
      const item = document.createElement("li");
      const iconUrl = safeSiteHref(skill.icon_url);
      if (iconUrl) {
        const icon = document.createElement("img");
        icon.src = iconUrl;
        icon.alt = "";
        item.append(icon);
      }

      const name = document.createElement("span");
      name.textContent = currentLanguage === "ar" && skill.name_ar ? skill.name_ar : (skill.name || "");
      item.append(name);
      return item;
    }));
  }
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
    applySiteContent();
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
  const localizedValue = currentLanguage === "ar" ? project[`${field}_ar`] : null;
  if (typeof localizedValue === "string" && localizedValue) return localizedValue;

  const value = project[field];
  return typeof value === "string" ? value : value[currentLanguage] || value.en;
}

function renderProjects() {
  projectGrid.replaceChildren(...displayedProjects.map(createProjectCard));
}

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";
  if (project.featured || project.is_featured) article.classList.add("project-card-featured");
  if (project.video_url) article.classList.add("project-card-video");
  const projectTitle = getProjectText(project, "title");

  const cover = document.createElement("div");
  cover.className = "project-cover";

  const previewButton = document.createElement("button");
  previewButton.type = "button";
  previewButton.className = "project-preview-button";
  previewButton.setAttribute("aria-label", `${translations[currentLanguage].viewProject}: ${projectTitle}`);

  if (project.video_url) {
    const video = document.createElement("video");
    video.playsInline = true;
    video.muted = true;
    video.loop = true;
    video.preload = "none";
    video.setAttribute("aria-label", projectTitle);
    if (project.poster_url) video.poster = project.poster_url;
    video.src = project.video_url;
    previewButton.append(video);
    const play = document.createElement("span");
    play.className = "project-play";
    play.setAttribute("aria-hidden", "true");
    play.textContent = "▶";
    previewButton.append(play);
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
    previewButton.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "project-cover-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = projectTitle.trim().slice(0, 1).toUpperCase();
    previewButton.append(fallback);
  }

  previewButton.addEventListener("click", () => openProjectDialog(project));
  cover.append(previewButton);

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

function openProjectDialog(project) {
  const dialog = document.getElementById("project-dialog");
  const media = document.getElementById("project-dialog-media");
  const title = document.getElementById("project-dialog-title");
  const category = document.getElementById("project-dialog-category");
  const description = document.getElementById("project-dialog-description");
  const close = dialog.querySelector(".project-dialog-close");

  media.replaceChildren();
  if (project.video_url) {
    const video = document.createElement("video");
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    if (project.poster_url) video.poster = project.poster_url;
    video.src = project.video_url;
    video.setAttribute("aria-label", getProjectText(project, "title"));
    media.append(video);
  } else if (project.image_url) {
    const image = document.createElement("img");
    image.src = project.image_url;
    image.alt = getProjectText(project, "title");
    media.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "project-cover-fallback";
    fallback.textContent = getProjectText(project, "title").trim().slice(0, 1).toUpperCase();
    media.append(fallback);
  }

  title.textContent = getProjectText(project, "title");
  category.textContent = getProjectText(project, "category");
  description.textContent = getProjectText(project, "description");

  close.setAttribute("aria-label", currentLanguage === "ar" ? "إغلاق معاينة المشروع" : "Close project preview");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("dialog-open");
}

function closeProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  const video = dialog.querySelector("video");
  if (video) video.pause();
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  document.body.classList.remove("dialog-open");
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
    const { data: siteContentRow, error: contentError } = await window.portfolioSupabase
      .getClient()
      .from("portfolio_content")
      .select("value")
      .eq("key", "main")
      .maybeSingle();

    if (contentError) throw contentError;
    currentSiteContent = mergeSiteContent(siteContentRow?.value);
    applyTranslations(currentLanguage);
    applySiteContent();

    const { data: portfolioSetting, error: settingsError } = await window.portfolioSupabase
      .getClient()
      .from("portfolio_settings")
      .select("value")
      .eq("key", "legacy-projects-imported")
      .maybeSingle();

    if (settingsError) throw settingsError;

    const { data, error } = await window.portfolioSupabase
      .getClient()
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) throw error;

    displayedProjects = portfolioSetting?.value === true ? data : [...featuredProjects, ...data];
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

const projectDialog = document.getElementById("project-dialog");
if (projectDialog) {
  projectDialog.querySelector(".project-dialog-close").addEventListener("click", closeProjectDialog);
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) closeProjectDialog();
  });
  projectDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  projectDialog.addEventListener("cancel", () => document.body.classList.remove("dialog-open"));
}
