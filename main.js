document.documentElement.classList.add("js");
const menu = document.querySelector(".menu");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  document.getElementById("links").classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
document.querySelectorAll("[data-year]").forEach(n => n.textContent = new Date().getFullYear());
document.querySelectorAll("[data-photo]").forEach(img => {
  const missing = () => img.remove();
  if (img.complete && !img.naturalWidth) missing(); else img.addEventListener("error", missing);
});

const form = document.getElementById("inquiry");
if (form) {
  const ids = ["name", "user", "type", "desc"];
  const messages = {
    name: "Please enter your name.", user: "Please enter your Discord username.",
    type: "Please choose a project type.", desc: "Please describe your project in at least 20 characters."
  };
  const get = id => document.getElementById(id);
  form.addEventListener("submit", e => {
    e.preventDefault();
    let first = null;
    ids.forEach(id => {
      const v = get(id).value.trim();
      const bad = !v || (id === "desc" && v.length < 20);
      get(id + "-error").textContent = bad ? messages[id] : "";
      get(id).setAttribute("aria-invalid", String(bad));
      get(id).setAttribute("aria-describedby", id + "-error");
      if (bad && !first) first = get(id);
    });
    if (first) { get("result").hidden = true; first.focus(); return; }
    let text = "Project inquiry\nName: " + get("name").value.trim() + "\nDiscord: " + get("user").value.trim() +
      "\nType: " + get("type").value + "\n\n" + get("desc").value.trim();
    if (get("extra").value.trim()) text += "\n\nAdditional details: " + get("extra").value.trim();
    get("out").value = text; get("status").textContent = ""; get("result").hidden = false;
    get("out").focus();
  });
  get("copy").addEventListener("click", () => {
    const manual = () => { get("out").select(); get("status").textContent = "Select the text above and copy it."; };
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(get("out").value)
      .then(() => get("status").textContent = "Copied. Paste it into a Discord or Instagram message to send it.", manual);
  });
}
