const loginForm = document.getElementById("login-form");
const dashboard = document.getElementById("admin-dashboard");
const message = document.getElementById("admin-message");
const projectForm = document.getElementById("project-form");
const projectList = document.getElementById("admin-project-list");
const projectListStatus = document.getElementById("project-list-status");
const saveButton = document.getElementById("save-project");
const cancelEditButton = document.getElementById("cancel-edit");
const clientState = window.portfolioSupabase;
let supabaseClient;
let editingId = null;

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("is-error", isError);
}

function setFormBusy(isBusy) {
  saveButton.disabled = isBusy;
  saveButton.textContent = isBusy ? "Saving…" : editingId ? "Update project" : "Save project";
}

function resetProjectForm() {
  projectForm.reset();
  document.getElementById("project-order").value = "0";
  editingId = null;
  document.getElementById("project-id").value = "";
  document.getElementById("form-title").textContent = "Add a project";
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
    throw new Error(`${fieldName} must be a valid HTTPS URL.`);
  }

  if (url.protocol !== "https:") {
    throw new Error(`${fieldName} must use HTTPS.`);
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
  info.textContent = `${project.category} · ${project.is_published ? "Published" : "Draft"}`;

  details.append(title, info);

  const actions = document.createElement("div");
  actions.className = "admin-project-actions";

  const editButton = document.createElement("button");
  editButton.className = "button button-outline";
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.addEventListener("click", () => startEditing(project));

  const deleteButton = document.createElement("button");
  deleteButton.className = "button button-danger";
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteProject(project));

  actions.append(editButton, deleteButton);
  row.append(details, actions);
  return row;
}

async function loadAdminProjects() {
  projectListStatus.textContent = "Loading projects…";

  try {
    const { data, error } = await supabaseClient
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) throw error;

    projectList.replaceChildren(...data.map(createAdminProject));
    projectListStatus.textContent = data.length ? "" : "No projects yet. Add your first project above.";
  } catch (error) {
    console.error("Could not load admin projects:", error);
    projectListStatus.textContent = `Could not load projects: ${error.message}`;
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
  document.getElementById("form-title").textContent = "Edit project";
  cancelEditButton.hidden = false;
  setFormBusy(false);
  document.getElementById("form-title").scrollIntoView({ behavior: "smooth", block: "center" });
}

async function deleteProject(project) {
  if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;

  setMessage("");
  try {
    const { error } = await supabaseClient.from("projects").delete().eq("id", project.id);
    if (error) throw error;

    if (editingId === project.id) resetProjectForm();
    setMessage("Project deleted.");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not delete portfolio project:", error);
    setMessage(`Could not delete the project: ${error.message}`, true);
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
    setMessage("This account does not have administrator access. Ask the site owner to grant access.", true);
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
      throw new Error("Configure the Supabase URL and public anon key in js/supabase-config.js before signing in.");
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
    setMessage(error.message || "Sign-in failed. Please try again.", true);
  }
});

document.getElementById("request-password-reset").addEventListener("click", async () => {
  setMessage("");

  try {
    if (!clientState.isConfigured()) {
      throw new Error("Configure the Supabase project URL and public anon key before requesting a password reset.");
    }

    supabaseClient = clientState.getClient();
    const email = document.getElementById("email").value.trim();
    if (!email) {
      document.getElementById("email").focus();
      throw new Error("Enter your account email first.");
    }

    const redirectTo = new URL("reset-password.html", window.location.href).href;
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;

    setMessage("If an account exists for this address, Supabase will send a password-reset link.");
  } catch (error) {
    console.error("Could not request a password reset:", error);
    setMessage(error.message || "Could not request a password reset.", true);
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
      image_url: safeExternalUrl(formData.get("image_url"), "Cover image URL"),
      project_url: safeExternalUrl(formData.get("project_url"), "Project URL"),
      source_url: safeExternalUrl(formData.get("source_url"), "Source URL"),
      sort_order: Number.parseInt(formData.get("sort_order"), 10) || 0,
      is_published: formData.get("is_published") === "on"
    };

    const result = editingId
      ? await supabaseClient.from("projects").update(project).eq("id", editingId)
      : await supabaseClient.from("projects").insert(project);

    if (result.error) throw result.error;

    resetProjectForm();
    setMessage("Project saved.");
    await loadAdminProjects();
  } catch (error) {
    console.error("Could not save portfolio project:", error);
    setMessage(error.message || "Could not save the project.", true);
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
    setMessage("You have been signed out.");
  } catch (error) {
    console.error("Could not sign out:", error);
    setMessage(error.message || "Could not sign out.", true);
  }
});

async function initializeAdmin() {
  if (!clientState.isConfigured()) {
    setMessage("Add your Supabase project URL and public anon key to js/supabase-config.js to enable the admin dashboard.", true);
    return;
  }

  try {
    supabaseClient = clientState.getClient();
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session) await verifyAdministrator(data.session.user);
  } catch (error) {
    console.error("Could not initialize the admin dashboard:", error);
    setMessage(error.message || "Could not initialize the admin dashboard.", true);
  }
}

initializeAdmin();
