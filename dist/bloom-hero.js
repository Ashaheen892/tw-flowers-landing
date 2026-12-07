var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "fl-btn ghost" : tone === "light" ? "fl-btn light" : "fl-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "fl-dark" : scheme === "light" ? "fl-light" : "fl-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Ruwudu:wght@400;700&family=Alexandria:wght@300;400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("fl-kit-font", on), document.getElementById("fl-fonts")) return;
  const link = document.createElement("link");
  link.id = "fl-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("fl-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--fl-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".fl-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".fl-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#2b1d22; --ink-soft:#4a3a40; --muted:#8a7a7f; --line:#ecdfe1; --page:#fbf5f3; --card:#ffffff; --soft:#f6e8e8; --soft-2:#efd8da; --accent:#c2456b; --accent-2:#2f5d4e;", DARK = "--ink:#f7eef0; --ink-soft:#e2d4d8; --muted:#b39fa6; --line:rgba(247,238,240,.14); --page:#1b1418; --card:#251c21; --soft:#2f242a; --soft-2:#3a2c33; --accent:#e5779a; --accent-2:#7fb8a4;", baseCss = `
html[data-lp-editing="0"] .fl-empty, html[data-lp-editing="0"] .fl-hint { display: none !important; }
.fl-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.fl-host) { background: #fbf5f3; }
html.fl-mode-light { ${LIGHT} }
html.fl-mode-dark { ${DARK} }
html.fl-mode-dark body:has(.fl-host) { background: #1b1418; }
.component-card:has(> .fl-host:not(:empty)) { min-height: 0; }
.fl-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--fl-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.fl-kit-font .fl-root { --display:'Ruwudu', serif; --sans:'Alexandria', system-ui, sans-serif; font-family: var(--sans); }
.fl-root.fl-light { ${LIGHT} }
.fl-root.fl-dark, html.fl-mode-dark .fl-root.fl-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.fl-mode-light) body:has(.fl-host) { background: #1b1418; }
  html:not(.fl-mode-light) .fl-root.fl-auto { ${DARK} }
}
.fl-root *, .fl-root *::before, .fl-root *::after { box-sizing: border-box; }
.fl-root img { max-width: 100%; display: block; }
.fl-root :where(a) { color: inherit; text-decoration: none; }
.fl-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.fl-root :where(ul, ol) { padding: 0; list-style: none; }
.fl-root :where(button, a, input, select, textarea) { font: inherit; }
.fl-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.fl-sec { padding-block: clamp(56px, 8vw, 112px); }
.fl-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.fl-head.is-start { margin-inline: 0; text-align: start; }
.fl-lead { color: var(--muted); margin-top: 10px; }
.fl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.fl-root a.fl-btn, .fl-root button.fl-btn { color: var(--color-primary-reverse, #fff); }
.fl-root a.fl-btn.ghost, .fl-root button.fl-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.fl-root a.fl-btn.ghost:hover, .fl-root button.fl-btn.ghost:hover { border-color: var(--ink); }
.fl-root a.fl-btn.light, .fl-root button.fl-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.fl-btn:focus-visible, .fl-root a:focus-visible, .fl-root button:focus-visible, .fl-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.fl-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.fl-rev.in { opacity: 1; transform: none; }
.fl-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.fl-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.fl-hint { font-size: .72rem; color: var(--muted); }
.fl-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 10px; color: var(--accent); font-size: .84rem; font-weight: 600; letter-spacing: .04em; }
.fl-kicker::before, .fl-kicker::after { content: ""; width: 10px; height: 10px; border-radius: 50% 0; background: currentColor; opacity: .7; }
.fl-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(2rem, 4.4vw, 3.1rem); line-height: 1.35; }
.fl-btn { border-radius: 999px 999px 999px 8px; padding-inline: 30px; }
.fl-btn:hover { transform: translateY(-2px); }
.fl-card { background: var(--card); border-radius: 26px; }
@media (prefers-reduced-motion: reduce) {
  .fl-rev { opacity: 1; transform: none; transition: none; }
  .fl-root *, .fl-root *::before, .fl-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="fl-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
function mount(host, id, css2) {
  host.classList.add("fl-host"), injectFonts(), injectStyles("fl-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.fl-bh { position: relative; overflow: hidden; }
.fl-bh-grid { display: grid; gap: clamp(28px, 5vw, 64px); align-items: center; }
@container (min-width: 900px) { .fl-bh-grid { grid-template-columns: 1.05fr .95fr; } }
.fl-bh-copy { position: relative; z-index: 1; }
.fl-bh-title { font-family: var(--display); font-weight: 700; font-size: clamp(2.4rem, 6vw, 4.6rem); line-height: 1.25; margin: 6px 0 16px; }
.fl-bh-title em { display: block; font-style: normal; color: var(--accent); }
.fl-bh-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 26px; }
.fl-bh-chips span { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); font-size: .84rem; }
.fl-bh-chips span::before { content: ""; width: 9px; height: 9px; border-radius: 50% 0; background: var(--accent); }
.fl-bh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 22px; }
.fl-bh-price { display: grid; line-height: 1.2; }
.fl-bh-price strong { font-size: 1.7rem; }
.fl-bh-price s { color: var(--muted); font-size: .9rem; }
.fl-bh-note { margin-top: 18px; display: inline-flex; align-items: center; gap: 10px; color: var(--accent-2); font-weight: 600; font-size: .9rem; }
.fl-bh-note i { width: 10px; height: 10px; border-radius: 50%; background: currentColor; box-shadow: 0 0 0 5px color-mix(in srgb, currentColor 20%, transparent); }
.fl-bh-art { position: relative; justify-self: center; width: min(100%, 470px); }
.fl-bh-arch { aspect-ratio: 4 / 5; border-radius: 999px 999px 26px 26px; overflow: hidden; background: var(--soft); box-shadow: 0 40px 70px -46px rgba(80, 20, 40, .55); }
.fl-bh-arch img { width: 100%; height: 100%; object-fit: cover; }
.fl-bh-round { position: absolute; width: 38%; aspect-ratio: 1; inset-inline-start: -10%; bottom: 8%; border-radius: 50%; overflow: hidden; border: 8px solid var(--page); background: var(--soft); }
.fl-bh-round img { width: 100%; height: 100%; object-fit: cover; }
.fl-bh-petal { position: absolute; width: 22px; height: 22px; border-radius: 50% 0; background: var(--accent); opacity: .5; animation: fl-fall 9s linear infinite; }
.fl-bh-petal:nth-of-type(1) { top: 8%; inset-inline-end: -4%; }
.fl-bh-petal:nth-of-type(2) { top: 40%; inset-inline-end: -10%; width: 14px; height: 14px; animation-delay: -3s; background: var(--accent-2); }
.fl-bh-petal:nth-of-type(3) { top: 70%; inset-inline-end: 4%; width: 18px; height: 18px; animation-delay: -6s; }
@keyframes fl-fall { 0% { transform: translateY(-20px) rotate(0); } 50% { transform: translateY(20px) rotate(120deg); } 100% { transform: translateY(-20px) rotate(360deg); } }`, _BloomHero = class _BloomHero extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "fl-bloom-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), price = numOf(cfg.price), old = numOf(cfg.old_price), chips = rows(cfg, "chips").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`fl-root fl-sec fl-bh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap fl-bh-grid">
        <div class="fl-bh-copy fl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="fl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="fl-bh-title">${title}${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="fl-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${chips.length ? html`<div class="fl-bh-chips">${chips.map((chip) => html`<span>${chip}</span>`)}</div>` : nothing}
          <div class="fl-bh-buy">
            ${price ? html`<p class="fl-bh-price"><strong>${priceText(price)}</strong>${old > price ? html`<s>${priceText(old)}</s>` : nothing}</p>` : nothing}
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
          ${localizedString(cfg.delivery) ? html`<p class="fl-bh-note"><i aria-hidden="true"></i>${localizedString(cfg.delivery)}</p>` : nothing}
        </div>
        <div class="fl-bh-art fl-rev" style="--i:1">
          <figure class="fl-bh-arch">${img(cfg.image, title)}</figure>
          ${cfg.image2 ? html`<figure class="fl-bh-round">${img(cfg.image2, title)}</figure>` : nothing}
          <span class="fl-bh-petal" aria-hidden="true"></span><span class="fl-bh-petal" aria-hidden="true"></span><span class="fl-bh-petal" aria-hidden="true"></span>
        </div>
      </div>
    </section>`;
  }
};
__name(_BloomHero, "BloomHero");
let BloomHero = _BloomHero;
__decorateClass([
  property({ type: Object })
], BloomHero.prototype, "config");
typeof BloomHero < "u" && BloomHero.registerSallaComponent("salla-bloom-hero");
export {
  BloomHero as default
};
