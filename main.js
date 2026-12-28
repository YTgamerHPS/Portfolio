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

// Fill both to receive inquiries in your Discord DM. Both values are public, not secrets.
const ENDPOINT = "https://ytgamerhps-contact.harshpratapsingh6161.workers.dev"; // Worker address, e.g. "https://ytgamerhps-contact.yourname.workers.dev"
const SITE_KEY = "0x4AAAAAAHGYvEExv3XgTlAB"; // Turnstile SITE key (never the secret key)

const form = document.getElementById("inquiry");
if (form) {
  const live = Boolean(ENDPOINT && SITE_KEY);
  let token = "", widget;
  if (live) {
    document.getElementById("note").textContent = "Your inquiry is sent to me privately on Discord. I will reply to the Discord username you enter.";
    document.getElementById("send").textContent = "Send Inquiry";
    window.onTurnstile = () => {
      widget = turnstile.render("#captcha", { sitekey: SITE_KEY, callback: t => token = t, "expired-callback": () => token = "" });
    };
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstile&render=explicit";
    document.head.appendChild(s);
  }
  const ids = ["name", "user", "type", "desc"];
  const messages = {
    name: "Please enter your name.", user: "Please enter your Discord username.",
    type: "Please choose a project type.", desc: "Please describe your project in at least 20 characters."
  };
  const get = id => document.getElementById(id);
  form.addEventListener("submit", async e => {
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
    const showCopy = () => {
      get("out").value = text; get("status").textContent = ""; get("result").hidden = false;
      get("out").focus();
    };
    if (!live) return showCopy();
    const say = m => get("send-status").textContent = m;
    if (!token) return say("Please wait for the security check to finish, then try again.");
    get("result").hidden = true; get("send").disabled = true; say("Sending...");
    const data = { token };
    ["name", "user", "type", "desc", "extra"].forEach(id => data[id] = get(id).value.trim());
    try {
      const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error();
      form.reset(); say("Your inquiry has been sent.");
    } catch {
      say("Sorry, it could not be sent. Copy the message below and send it to me on Discord.");
      showCopy();
    }
    get("send").disabled = false; token = ""; if (window.turnstile) turnstile.reset(widget);
  });
  get("copy").addEventListener("click", () => {
    const manual = () => { get("out").select(); get("status").textContent = "Select the text above and copy it."; };
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(get("out").value)
      .then(() => get("status").textContent = "Copied. Paste it into a Discord or Instagram message to send it.", manual);
  });
}
