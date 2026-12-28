// To add a project, copy one { ... } block, edit it, and save. "status" is optional.
const PROJECTS = [
  {
    name: "Raizen SMP",
    category: "Minecraft Server Development",
    description: "Raizen SMP is a Minecraft server project focused on creating an organized multiplayer experience through server configuration, plugin management, permissions, and gameplay systems.",
    overview: "A multiplayer server I have worked on, with attention to keeping its setup organised.",
    gameplay: "",
    technical: ["Server configuration", "Plugin management", "Permissions", "Gameplay systems"],
    server: "play.raizensmp.fun:19141",
    discord: "https://discord.gg/ZKyGjvd5vp",
    status: ""
  },
  {
    name: "Titan SMP",
    category: "Minecraft Server Development",
    description: "Titan SMP is a Minecraft server project centered around a Lifesteal and Economy experience. The project involves server configuration, plugin management, permissions, and gameplay-related systems.",
    overview: "A server I have worked on that is built around Lifesteal and Economy play.",
    gameplay: "Lifesteal and Economy",
    technical: ["Server configuration", "Plugin management", "Permissions", "Gameplay systems"],
    server: "play.titansmp.fun:19160",
    discord: "https://discord.gg/scmrjX67ch",
    status: ""
  }
];

(function () {
  const box = document.getElementById("projects");
  if (!box) return;
  const full = box.dataset.mode === "full";
  // Text is added with textContent only, so project data can never run as HTML.
  function el(tag, text, cls, parent) {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }
  if (!PROJECTS.length) el("p", "Projects will appear here soon.", "", box);
  PROJECTS.forEach(function (p) {
    const card = el("article", "", full ? "card project" : "card", box);
    el("p", p.category.toUpperCase(), "label", card);
    el(full ? "h2" : "h3", p.name, "", card);
    if (p.status) el("p", "Status: " + p.status, "", card);
    el("p", p.description, "", card);
    if (full && p.overview) { el("h3", "Overview", "", card); el("p", p.overview, "", card); }
    if (full && p.gameplay) { el("h3", "Gameplay identity", "", card); el("p", p.gameplay, "", card); }
    if (full) el("h3", "Technical areas", "", card);
    const tags = el("ul", "", "tags", card);
    p.technical.forEach(function (t) { el("li", t, "", tags); });
    const row = el("div", "", "actions", card);
    if (p.discord && p.discord.startsWith("https://")) {
      const a = el("a", "Discord Community", "btn", row);
      a.href = p.discord; a.target = "_blank"; a.rel = "noopener noreferrer";
    }
    if (p.server) {
      const b = el("button", "Server Information", "btn ghost", row);
      const info = el("p", "Server address: " + p.server, "address", card);
      info.hidden = true; b.type = "button"; b.setAttribute("aria-expanded", "false");
      b.addEventListener("click", function () {
        info.hidden = !info.hidden; b.setAttribute("aria-expanded", String(!info.hidden));
      });
    }
  });
})();
