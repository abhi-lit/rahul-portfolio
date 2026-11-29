"use strict";

// Fill these with the studio's public business details before a public launch.
// Values entered through the page are local previews on the current browser.
const STUDIO_CONTACT = {
  email: "rahul0116vishwakarma@gmail.com",
  instagram: "https://www.instagram.com/sh.ree_0009?cnvx=MTNzaDl6M2NiNDk2dQ==",
  linkedin: "https://www.linkedin.com/in/rahul-vishwakarma-756606288?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  behance: ""
};

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const icon = (button, name) => button.querySelector("use").setAttribute("href", "#" + name);
const imagePath = name => "assets/images/" + name + ".webp";
function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function svgIcon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#" + name);
  svg.append(use);
  return svg;
}

const menu = $("#mobile-nav");
const menuButton = $(".menu-toggle");
function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  icon(menuButton, open ? "cross" : "menuicon");
  if(open && window.gsap && !motionPreference.matches){gsap.fromTo(menu,{opacity:0,y:-8},{opacity:1,y:0,duration:.25,overwrite:true,clearProps:"opacity,transform"});gsap.fromTo(menu.querySelectorAll("a"),{opacity:0,y:-6},{opacity:1,y:0,stagger:.045,duration:.25,overwrite:true,clearProps:"opacity,transform"});}

}
menuButton.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("click", event => { if (!menu.hidden && !event.target.closest(".mast")) setMenu(false); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !menu.hidden) { setMenu(false); menuButton.focus(); }
});
window.matchMedia("(min-width:901px)").addEventListener("change", () => setMenu(false));

const mast = $(".mast");
if (mast) {
  const syncMast = () => mast.classList.toggle("is-scrolled", window.scrollY > 12);
  syncMast();
  window.addEventListener("scroll", syncMast, { passive: true });
}

const loop = $("#loop-toggle");
const hero = $(".hero");
const phoneWidth = window.matchMedia("(max-width:620px)");
const connection = navigator.connection;
let heroVisible = false;
let userPaused = false;

function updateHeroMotion() {
  const staticView = motionPreference.matches || Boolean(connection?.saveData);
  const idle = document.hidden || !heroVisible;
  hero.classList.toggle("hero-idle", idle || staticView);
  $(".loop-control").hidden = staticView;
}
function setLoop(paused) {
  userPaused = paused;
  hero.classList.toggle("loop-stopped", paused);
  if (paused) hero.classList.remove("tracking-pointer");
  loop.setAttribute("aria-pressed", String(paused));
  loop.setAttribute("aria-label", paused ? "Resume background animation" : "Pause background animation");
  icon(loop, paused ? "play" : "pause");
  updateHeroMotion();
}
if ("IntersectionObserver" in window) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    updateHeroMotion();
  });
  heroObserver.observe(hero);
} else {
  heroVisible = true;
}
updateHeroMotion();
motionPreference.addEventListener("change", updateHeroMotion);
connection?.addEventListener("change", updateHeroMotion);
document.addEventListener("visibilitychange", updateHeroMotion);
loop.addEventListener("click", () => setLoop(!userPaused));

const contactDialog = $("#contact-dialog");
contactDialog.querySelector(".dismiss").onclick = () => contactDialog.close();
contactDialog.onclick = event => { if (event.target === contactDialog) contactDialog.close(); };
const contactTypes = {
  email: { label: "Email", type: "email", example: "Studio email", prefix: "mailto:", icon: "envelope" },
  instagram: { label: "Instagram", type: "url", example: "https://www.instagram.com/studio", host: "instagram.com", icon: "instagram" },
  linkedin: { label: "LinkedIn", type: "url", example: "https://www.linkedin.com/company/studio", host: "linkedin.com", icon: "linkedin" },
  behance: { label: "Behance", type: "url", example: "https://www.behance.net/studio", host: "behance.net", icon: "behance" }
};
function validContact(key, raw) {
  if (!raw || typeof raw !== "string") return "";
  const value = raw.trim();
  if (key === "email") return /^[^\s@?&#:]+@[^\s@?&#:]+\.[^\s@?&#:]+$/.test(value) ? value : "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === contactTypes[key].host || url.hostname.endsWith("." + contactTypes[key].host)) && url.pathname.split("/").some(Boolean) && !url.username && !url.password ? url.href : "";
  } catch { return ""; }
}
let localContact = {};
try { const saved = JSON.parse(localStorage.getItem("loop-works-public-contacts") || "{}"); if (saved && typeof saved === "object") localContact = saved; } catch {}
const getContact = key => validContact(key, STUDIO_CONTACT[key]) || validContact(key, localContact[key]);
const formDialog = $("#contact-dialog");
function prepareForm(title) {
  $("#form-title").textContent = title;
  const content = $("#form-content");
  content.replaceChildren();
  return content;
}
function openContactSetup(key) {
  const item = contactTypes[key];
  const content = prepareForm("Add studio " + item.label);
  const note = node("p", "", "Use a public studio contact. This preview saves it in this browser. Set the same value in public/studio.js to publish it for everyone.");
  const form = node("form");
  const label = node("label", "", item.example);
  const input = node("input");
  input.type = item.type; input.required = true; input.maxLength = 250; input.autocomplete = "off";
  input.value = getContact(key); label.append(input);
  input.addEventListener("input", () => input.setCustomValidity(""));
  const save = node("button", "pill", "Save contact"); save.type = "submit";
  form.append(label, save); content.append(note, form);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = validContact(key, input.value);
    if (!value) { input.setCustomValidity(item.host ? "Use a full HTTPS profile URL on " + item.host + "." : "Enter a valid public business contact."); input.reportValidity(); return; }
    localContact[key] = value;
    try { localStorage.setItem("loop-works-public-contacts", JSON.stringify(localContact)); } catch {}
    renderContacts(); formDialog.close();
    $("#contact-" + key).focus({preventScroll:true});
  });
  formDialog.showModal();
}
function renderContacts() {
  const links = Object.entries(contactTypes).map(([key,item]) => {
    const value = getContact(key);
    if (!value) {
      const button = node("button", "pill");
      button.id = "contact-" + key;
      const plus = node("span", "add", "+"); plus.setAttribute("aria-hidden","true");
      button.append(svgIcon(item.icon), document.createTextNode(item.label), plus);
      button.setAttribute("aria-label", "Add public studio " + item.label + " contact");
      button.addEventListener("click", () => openContactSetup(key));
      return button;
    }
    const link = node("a", "pill");
    link.id = "contact-" + key;
    link.append(svgIcon(item.icon), document.createTextNode(item.prefix ? value : item.label));
    link.href = item.prefix ? item.prefix + value : value;
    if (item.host) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    return link;
  });
  $("#contact-links").replaceChildren(...links);
}
renderContacts();
$(".brief-open").addEventListener("click", () => {
  const content = prepareForm("Start a project");
  const recipient = getContact("email");
  const help = node("p", "", recipient ? "Write a short brief to send to the studio." : "Write a short brief. Download a copy or choose a recipient in your email app.");
  const form = node("form");
  const titleLabel = node("label", "", "Project name"), title = node("input");
  title.required = true; title.maxLength = 100; titleLabel.append(title);
  const bodyLabel = node("label", "", "What would you like to make?"), body = node("textarea");
  body.required = true; body.maxLength = 1800; bodyLabel.append(body);
  const actions = node("div", "form-actions");
  const email = node("button", "pill", "Open in email"); email.type = "submit";
  const download = node("button", "pill", "Download brief"); download.type = "button";
  actions.append(email, download); form.append(titleLabel,bodyLabel,actions);
  form.addEventListener("submit", event => {
    event.preventDefault();
    location.href = "mailto:" + recipient + "?subject=" + encodeURIComponent(title.value.trim()) + "&body=" + encodeURIComponent(body.value.trim());
  });
  download.addEventListener("click", () => {
    if (!form.reportValidity()) return;
    const file = new Blob([title.value.trim() + "\n\n" + body.value.trim() + "\n"], {type:"text/plain;charset=utf-8"});
    const url = URL.createObjectURL(file);
    const link = node("a"); link.href = url; link.download = "studio-project-brief.txt"; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  content.append(help, form); formDialog.showModal();
});

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const effects = gsap.matchMedia();
  effects.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(".scroll-progress", {scaleX: 0}, {
      scaleX: 1, ease: "none", scrollTrigger: {start: 0, end: "max", scrub: true}
    });

    const compact = matchMedia("(max-width:900px), (pointer:coarse)").matches;
    const tl = gsap.timeline({defaults:{ease:"power2.out",clearProps:"transform,opacity"}});
    tl.from(".mast .brand, .desktop-nav a, .mast-actions",{y:-10,opacity:0,stagger:.09,duration:.7})
      .from(".hero-line > span",{yPercent:105,opacity:0,stagger:.24,duration:compact?1.05:1.45,ease:"power2.out"},"<.18")
      .from(".hero-wordmark svg",{scale:.72,rotation:-12,opacity:0,duration:compact?.85:1.1},"<.28")
      .from(".tagline, .glass-title, .hero-foot",{y:20,opacity:0,duration:compact?.9:1.15,stagger:.22,ease:"power2.out"},"<.32");

    ScrollTrigger.batch(".motion-card, .project-card", {
      start: "top 94%",
      once: true,
      onEnter: batch => gsap.from(batch, {
        y: compact ? 16 : 26,
        opacity: 0,
        duration: compact ? .5 : .72,
        stagger: .08,
        ease: "power2.out",
        clearProps: "transform,opacity"
      })
    });

    ScrollTrigger.batch(".section-heading h2, .section-heading .eyebrow, .studio-copy h2, .studio-copy h3, .studio-copy p, .skills-heading > *, .skill-card, .contact h2, .contact-body > div, .foot", {
      start: "top 96%",
      once: true,
      onEnter: batch => gsap.from(batch, {
        y: compact ? 12 : 24,
        opacity: 0,
        duration: compact ? .5 : .75,
        stagger: .06,
        ease: "power2.out",
        clearProps: "transform,opacity"
      })
    });
  });
  effects.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    gsap.to(".hero-art", {yPercent:6, ease:"none", scrollTrigger:{ trigger:".hero", start:"top top",end:"bottom top",scrub:true }});
    const trail = node("div", "hero-trail");
    trail.setAttribute("aria-hidden", "true");
    const ember = node("i");
    const violet = node("i");
    trail.append(violet, ember);
    // The warm spot follows closely. The broad violet light lingers behind it.
    document.body.append(trail);
    const followers = [violet, ember].map((light, index) => {
      const options = {duration: index === 0 ? .42 : .12, ease: "power3.out", force3D: true};
      return {x: gsap.quickTo(light, "x", options), y: gsap.quickTo(light, "y", options)};
    });
    let lastPointer = null;
    function hideTrail() {
      lastPointer = null;
      document.body.classList.remove("tracking-pointer");
    }
    function positionTrail() {
      if (!lastPointer) return;
      const {clientX: x, clientY: y} = lastPointer;
      const entering = !document.body.classList.contains("tracking-pointer");
      for (const follower of followers) {
        follower.x(x, entering ? x : undefined);
        follower.y(y, entering ? y : undefined);
      }
      if (entering) document.body.classList.add("tracking-pointer");
    }
    function followPointer(event) {
      if (event.pointerType !== "mouse") { hideTrail(); return; }
      lastPointer = {clientX: event.clientX, clientY: event.clientY};
      positionTrail();
    }
    window.addEventListener("pointermove", followPointer, {passive: true});
    document.documentElement.addEventListener("pointerleave", hideTrail);
    window.addEventListener("blur", hideTrail);
    return () => {
      hideTrail();
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener("pointerleave", hideTrail);
      window.removeEventListener("blur", hideTrail);
      trail.remove();
    };
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
