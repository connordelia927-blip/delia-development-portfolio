// ====== Customize these and your site updates automatically ======
const OWNER_NAME = "Connor Delia";
const BRAND_NAME = "Delia Development";

// Put your real links here
const CONTACT = {
  email: "connor.delia927@gmail.com",
  discordLabel: "Discord",
  discordUrl: "https://discord.com/" // replace with your invite/profile later
};

// Add/edit projects here (this is the main thing you’ll update over time)
const PROJECTS = [
  {
    title: "Ticket & Application Bot",
    description: "Discord bot that manages support tickets and staff applications with forms, logs, and mod tools.",
    category: "Discord Bot",
    tech: ["Python", "discord.py"],
    liveUrl: "",
    codeUrl: "",
    note: "Automates tickets + applications and keeps everything organized for staff."
  },
  {
    title: "Rust Server (Owner / Admin)",
    description: "I run and manage a Rust server: configuration, moderation, plugins/mods, and community support.",
    category: "Game Server",
    tech: ["Rust", "Server Admin", "Plugins/Mods"],
    liveUrl: "",
    codeUrl: "",
    note: "Server management, rules enforcement, performance tuning, and player support."
  },
  {
    title: "Roblox Game Development",
    description: "I build Roblox games and systems (gameplay mechanics, UI, scripting, and iteration/testing).",
    category: "Game Dev",
    tech: ["Roblox Studio", "Lua"],
    liveUrl: "",
    codeUrl: "",
    note: "Focus on fun gameplay + clean systems that work reliably."
  },
  {
    title: "Application Website",
    description: "Website for handling applications and forms with a clean UI and structured data flow.",
    category: "Website",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "",
    codeUrl: "",
    note: "Built to be simple, fast, and easy to maintain."
  }
];

const SKILLS = {
  core: ["HTML", "CSS", "JavaScript", "Python"],
  tools: ["Git & GitHub", "VS Code", "Discord Developer Portal"],
  learning: ["APIs", "Databases", "React", "Hosting/Deployments"]
};

// ====== Logic (no need to edit below unless you want to) ======
const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

document.getElementById("contactEmail").textContent = CONTACT.email;
document.getElementById("contactEmail").href = `mailto:${CONTACT.email}`;
document.getElementById("contactDiscord").textContent = CONTACT.discordLabel;
document.getElementById("contactDiscord").href = CONTACT.discordUrl;

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu on click
navMenu?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const projectsGrid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

document.getElementById("statProjects").textContent = String(PROJECTS.length);

// Populate filter options
const categories = ["all", ...Array.from(new Set(PROJECTS.map(p => p.category)))];
categories.forEach(cat => {
  const opt = document.createElement("option");
  opt.value = cat;
  opt.textContent = cat === "all" ? "All categories" : cat;
  filterSelect.appendChild(opt);
});

// Featured project = first project
const featured = PROJECTS[0];
document.getElementById("featuredTitle").textContent = featured.title;
document.getElementById("featuredDesc").textContent = featured.description;
document.getElementById("featuredTech").textContent = featured.tech.join(" • ");
document.getElementById("featuredNote").textContent = featured.note || "";

const featuredLive = document.getElementById("featuredLive");
const featuredCode = document.getElementById("featuredCode");

function safeLink(btn, url){
  if (!url) {
    btn.setAttribute("aria-disabled", "true");
    btn.classList.add("is-disabled");
    btn.href = "#";
    btn.addEventListener("click", (e) => e.preventDefault());
  } else {
    btn.href = url;
  }
}
safeLink(featuredLive, featured.liveUrl);
safeLink(featuredCode, featured.codeUrl);

// Skills
function fillList(id, items){
  const ul = document.getElementById(id);
  ul.innerHTML = "";
  items.forEach(x => {
    const li = document.createElement("li");
    li.textContent = x;
    ul.appendChild(li);
  });
}
fillList("skillsCore", SKILLS.core);
fillList("skillsTools", SKILLS.tools);
fillList("skillsLearning", SKILLS.learning);

// Render projects
function matchesSearch(project, q){
  if(!q) return true;
  const hay = (project.title + " " + project.description + " " + project.tech.join(" ") + " " + project.category).toLowerCase();
  return hay.includes(q.toLowerCase());
}

function renderProjects(){
  const q = searchInput.value.trim();
  const cat = filterSelect.value;

  const filtered = PROJECTS.filter(p => {
    const okCat = cat === "all" ? true : p.category === cat;
    const okSearch = matchesSearch(p, q);
    return okCat && okSearch;
  });

  projectsGrid.innerHTML = "";

  if(filtered.length === 0){
    const empty = document.createElement("div");
    empty.className = "card";
    empty.innerHTML = `<strong>No projects found.</strong><div class="muted" style="margin-top:6px;">Try a different search or category.</div>`;
    projectsGrid.appendChild(empty);
    return;
  }

  filtered.forEach(p => {
    const el = document.createElement("article");
    el.className = "card project";

    const chips = p.tech.map(t => `<span class="chip">${escapeHtml(t)}</span>`).join("");
    const links = `
      <div class="project__links">
        ${p.liveUrl ? `<a class="btn btn--small" href="${p.liveUrl}" target="_blank" rel="noreferrer">Live</a>` : ""}
        ${p.codeUrl ? `<a class="btn btn--small btn--ghost" href="${p.codeUrl}" target="_blank" rel="noreferrer">Code</a>` : ""}
        ${(!p.liveUrl && !p.codeUrl) ? `<span class="muted small">Add Live/Code links when ready</span>` : ""}
      </div>
    `;

    el.innerHTML = `
      <div class="project__meta">
        <div class="project__chips">${chips}</div>
        <span class="chip">${escapeHtml(p.category)}</span>
      </div>
      <h3 class="project__title">${escapeHtml(p.title)}</h3>
      <p class="project__desc">${escapeHtml(p.description)}</p>
      ${p.note ? `<p class="muted small" style="margin:0;">${escapeHtml(p.note)}</p>` : ""}
      ${links}
    `;

    projectsGrid.appendChild(el);
  });
}

function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

searchInput.addEventListener("input", renderProjects);
filterSelect.addEventListener("change", renderProjects);
renderProjects();
