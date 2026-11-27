
const menu = document.getElementById("menu");
const navigation = document.getElementById("primary-navigation");
const currentYear = document.getElementById("current-year");
const projectGrid = document.getElementById("project-grid");
const projectStatus = document.getElementById("project-status");

function setMenuOpen(isOpen) {
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  navigation.classList.toggle("is-open", isOpen);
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

currentYear.textContent = String(new Date().getFullYear());

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const cover = document.createElement("div");
  cover.className = "project-cover";

  if (project.image_url) {
    const image = document.createElement("img");
    image.src = project.image_url;
    image.alt = `${project.title} project preview`;
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("error", () => {
      const fallback = document.createElement("span");
      fallback.className = "project-cover-fallback";
      fallback.setAttribute("aria-hidden", "true");
      fallback.textContent = project.title.trim().slice(0, 1).toUpperCase();
      cover.replaceChildren(fallback);
    }, { once: true });
    cover.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "project-cover-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = project.title.trim().slice(0, 1).toUpperCase();
    cover.append(fallback);
  }

  const content = document.createElement("div");
  content.className = "project-card-content";

  const category = document.createElement("p");
  category.className = "project-category";
  category.textContent = project.category;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-card-description";
  description.textContent = project.description;

  content.append(category, title, description);
  const links = document.createElement("div");
  links.className = "project-links";

  for (const [label, url] of [["View project", project.project_url], ["Source", project.source_url]]) {
    if (!url) continue;

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${label} ↗`;
    links.append(link);
  }

  if (links.childElementCount > 0) content.append(links);
  article.append(cover, content);
  return article;
}

async function loadProjects() {
  if (!window.portfolioSupabase.isConfigured()) {
    projectStatus.textContent = "Projects are being prepared. Please check back soon.";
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

    projectGrid.replaceChildren(...data.map(createProjectCard));
    projectStatus.textContent = data.length ? "" : "No projects are published yet. New work will appear here soon.";
  } catch (error) {
    console.error("Could not load portfolio projects:", error);
    projectStatus.textContent = "Projects could not be loaded right now. Please try again later.";
  }
}

loadProjects();