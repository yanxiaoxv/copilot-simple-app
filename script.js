// Project data rendered into the grid; category drives the filter buttons.
const projects = [
  { title: "Feiniu NAS Toolkit", category: "tools",
    description: "Scripts and dashboards for managing a fnOS home NAS: backups, tunnels, and health checks." },
  { title: "Home Assistant Automations", category: "automation",
    description: "Lights, TV, and sensors orchestrated with Home Assistant scenes and schedules." },
  { title: "This Portfolio", category: "web",
    description: "A dependency-free portfolio template built with GitHub Copilot during Global Hack Week." },
  { title: "Token Watcher", category: "automation",
    description: "A tiny watcher that tracks API token balances and warns before quotas run out." },
  { title: "IPTV Playlist Builder", category: "tools",
    description: "Collects and dedupes live-stream sources into a clean M3U playlist for the TV." },
  { title: "Morning Briefing Page", category: "web",
    description: "A single-page daily briefing: weather, calendar, and headlines at a glance." },
];

const grid = document.getElementById("project-grid");

function renderProjects(filter) {
  grid.innerHTML = "";
  projects
    .filter((p) => filter === "all" || p.category === filter)
    .forEach((p) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `<span class="tag"></span><h3></h3><p></p>`;
      card.querySelector(".tag").textContent = p.category;
      card.querySelector("h3").textContent = p.title;
      card.querySelector("p").textContent = p.description;
      grid.appendChild(card);
    });
}
renderProjects("all");

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Dark / light theme toggle, remembered in localStorage.
const toggle = document.getElementById("theme-toggle");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  toggle.textContent = dark ? "☀️ Light" : "🌙 Dark";
}
applyTheme(localStorage.getItem("theme") === "dark");
toggle.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
  applyTheme(dark);
});

// Contact form: front-end validation demo (no backend).
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("cf-name").value.trim();
  const email = document.getElementById("cf-email").value.trim();
  const message = document.getElementById("cf-message").value.trim();
  const status = document.getElementById("form-status");
  if (!name || !email || !message) {
    status.textContent = "Please fill in every field.";
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    status.textContent = "That email address doesn't look right.";
    return;
  }
  status.textContent = `Thanks, ${name}! Your message has been noted.`;
  event.target.reset();
});
