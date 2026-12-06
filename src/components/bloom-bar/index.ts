import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getCollectionItems, getConfig, linkHref, localizedString, t, unwrapValue, watchLocale } from "../../utils/config.js";
import { announceCss, announceStrips, announceTone, rotateStrips, stopStrips } from "../../utils/announce.js";
import { applyTone, currentTone, savedTone, schemeOf } from "../../utils/landing.js";
import { baseCss, injectFonts, injectStyles, sectionStyle, setKitFont, watchReveal } from "../../utils/styles.js";

const css = `.fl-bar { position: relative; background: var(--fl-section-bg, var(--page)); border-bottom: 1px solid var(--line); }
.fl-nav { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 20px; min-height: 92px; padding-inline-end: calc(var(--pad) + 104px); padding-inline-start: calc(var(--pad) + 104px); }
.fl-logo { display: grid; justify-items: center; text-align: center; line-height: 1.1; color: var(--ink); }
.fl-logo span { font-family: var(--display); font-size: 2rem; }
.fl-logo small { margin-top: 4px; font-size: .68rem; letter-spacing: .12em; color: var(--accent); }
.fl-logo img { height: 50px; width: auto; max-width: 40vw; object-fit: contain; }
.fl-side { display: flex; gap: 22px; justify-content: flex-end; font-size: .92rem; }
.fl-side.is-end { justify-content: flex-start; }
.fl-side a { position: relative; padding-block: 6px; color: var(--ink-soft); }
.fl-side a::after { content: ""; position: absolute; inset-inline: 50%; bottom: 0; height: 2px; background: var(--accent); transition: inset-inline .3s; }
.fl-side a:hover { color: var(--ink); }
.fl-side a:hover::after { inset-inline: 0; }
.fl-tools { position: absolute; inset-inline-end: var(--pad); top: 50%; transform: translateY(-50%); display: flex; gap: 8px; }
.fl-menu, .fl-tone { display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid var(--line); border-radius: 50% 0 50% 50%; background: var(--card); color: var(--accent); cursor: pointer; }
.fl-tone svg { width: 18px; height: 18px; }
.fl-menu { display: none; }
@container (max-width: 900px) {
  .fl-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 0; min-height: 72px; padding-inline-start: var(--pad); }
  .fl-logo { order: -1; min-height: 72px; justify-items: start; align-content: center; text-align: start; }
  .fl-logo span { font-size: 1.6rem; }
  .fl-tools { top: 14px; transform: none; }
  .fl-side { display: none; }
  .fl-nav.is-open .fl-side { display: grid; width: 100%; gap: 0; padding-bottom: 6px; }
  .fl-nav.is-open .fl-side a { display: block; padding: 10px 2px; border-top: 1px solid var(--line); }
  .fl-menu { display: inline-grid; }
}`;

export default class BloomBar extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  @state() private dark = false;
  private stop = () => {};
  private pinned: HTMLElement | null = null;
  private opened: HTMLElement[] = [];
  private modeKey = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("fl-host");
    injectFonts();
    injectStyles("fl-base", baseCss);
    injectStyles("fl-announce", announceCss("fl", "petal"));
    injectStyles("fl-bloom-bar", css);
    const stopLocale = watchLocale(this);
    const stopReveal = watchReveal(this);
    const onTone = () => { this.dark = currentTone() === "dark"; };
    window.addEventListener("fl-tone", onTone);
    this.stop = () => {
      stopLocale();
      stopReveal();
      window.removeEventListener("fl-tone", onTone);
      this.release();
    };
  }

  protected willUpdate() {
    const cfg = getConfig(this.config);
    setKitFont(this.kitFont(cfg));
    const key = `${unwrapValue(cfg.default_mode) || "light"}|${this.showMode(cfg)}`;
    if (key === this.modeKey) return;
    this.modeKey = key;
    applyTone(this.openingMode(cfg));
    this.dark = currentTone() === "dark";
  }

  disconnectedCallback() {
    stopStrips(this, "fl");
    this.stop();
    super.disconnectedCallback();
  }

  protected updated() {
    rotateStrips(this, "fl");
    this.pin();
  }

  private showMode(cfg: Record<string, any>): boolean {
    if (cfg.show_mode_toggle == null || cfg.show_mode_toggle === "") return true;
    return flag(cfg.show_mode_toggle);
  }

  /** Missing or off inherits the Salla store font. On uses the kit typeface. */
  private kitFont(cfg: Record<string, any>): boolean {
    if (cfg.use_kit_font == null || cfg.use_kit_font === "") return false;
    return flag(cfg.use_kit_font);
  }

  private openingMode(cfg: Record<string, any>): "light" | "dark" {
    const base = String(unwrapValue(cfg.default_mode) || "light");
    if (this.showMode(cfg)) {
      const saved = savedTone();
      if (saved) return saved;
    }
    if (base === "system") return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return base === "dark" ? "dark" : "light";
  }

  /** Keep the page where it was. Focusing the sticky header otherwise jumps to the top. */
  private place(run: () => void) {
    const view = this.ownerDocument.defaultView;
    if (!view) {
      run();
      return;
    }
    const nodes = new Set<Element>([this.ownerDocument.documentElement, this.ownerDocument.body]);
    if (this.ownerDocument.scrollingElement) nodes.add(this.ownerDocument.scrollingElement);
    let node: HTMLElement | null = this;
    while (node) {
      nodes.add(node);
      node = node.parentElement;
    }
    const marks = [...nodes].map((el) => [el, el.scrollTop] as const);
    const x = view.scrollX;
    const y = view.scrollY;
    const put = () => {
      for (const [el, top] of marks) if (el.scrollTop !== top) el.scrollTop = top;
      if (Math.abs(view.scrollY - y) > 1 || Math.abs(view.scrollX - x) > 1) view.scrollTo(x, y);
    };
    run();
    put();
    view.requestAnimationFrame(() => {
      put();
      view.requestAnimationFrame(put);
    });
  }

  private outerBox(): HTMLElement {
    let node: HTMLElement = this;
    while (node.parentElement && node.parentElement !== document.body && node.parentElement !== document.documentElement) {
      const parent = node.parentElement;
      const sections = [...parent.children].filter((el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE");
      if (sections.length > 1) return node;
      node = parent;
    }
    return node;
  }

  private pin() {
    const cfg = getConfig(this.config);
    const sticky = flag(cfg.sticky);
    const outer = this.outerBox();
    if (this.pinned && this.pinned !== outer) this.release();
    this.pinned = outer;
    outer.style.position = sticky ? "sticky" : "";
    outer.style.top = sticky ? "0" : "";
    outer.style.zIndex = sticky ? "40" : "";
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
    if (!sticky) return;
    let node = outer.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const flow = getComputedStyle(node);
      if (flow.overflowY === "auto" || flow.overflowY === "scroll") break;
      if (flow.overflowY === "hidden" || flow.overflowX === "hidden") {
        node.style.overflow = "clip";
        this.opened.push(node);
      }
      node = node.parentElement;
    }
  }

  private release() {
    if (this.pinned) {
      this.pinned.style.position = this.pinned.style.top = this.pinned.style.zIndex = "";
      this.pinned = null;
    }
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
  }

  render() {
    const cfg = getConfig(this.config);
    const brand = localizedString(cfg.brand) || ((window as any).Salla?.config?.get?.("store.name") as string) || "";
    const mark = localizedString(cfg.mark);
    const links = getCollectionItems<Record<string, any>>(cfg.links, "links")
      .map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" }))
      .filter((item) => item.label);
    const logo = (this.dark && cfg.logo_dark) || cfg.logo;

    const half = Math.ceil(links.length / 2);
    const item = (link: (typeof links)[number]) => html`<li><a href=${link.url} @click=${() => { this.open = false; }}>${link.label}</a></li>`;
    return html`${announceStrips(cfg, "fl", "petal", `fl-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <header class=${`fl-root fl-bar ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <nav class="fl-nav fl-wrap ${this.open ? "is-open" : ""}">
        <ul class="fl-side">${links.slice(0, half).map(item)}</ul>
        <a href=${linkHref(cfg.home_url) || "#"} class="fl-logo" aria-label=${brand}>
          ${logo ? html`<img src=${logo} alt=${brand} />` : html`<span>${brand}</span>${mark ? html`<small>${mark}</small>` : nothing}`}
        </a>
        <ul class="fl-side is-end">${links.slice(half).map(item)}</ul>
        <span class="fl-tools">${this.showMode(cfg) ? html`<button type="button" class="fl-tone" aria-pressed=${this.dark ? "true" : "false"} aria-label=${this.dark ? t({ ar: "التبديل إلى الوضع الفاتح", en: "Switch to light mode" }) : t({ ar: "التبديل إلى الوضع الداكن", en: "Switch to dark mode" })} @mousedown=${(event: Event) => event.preventDefault()} @click=${() => this.place(() => { applyTone(this.dark ? "light" : "dark"); this.dark = currentTone() === "dark"; })}>
          ${this.dark
            ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" /><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" /></g></svg>`
            : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 2.4a9 9 0 1 0 7.1 13.6A8 8 0 0 1 14.5 2.4z" /></svg>`}
        </button>` : nothing}
        <button type="button" class="fl-menu" aria-expanded=${this.open ? "true" : "false"} aria-label=${t({ ar: "القائمة", en: "Menu" })} @click=${() => { this.open = !this.open; }}>☰</button></span>
      </nav>
    </header>`;
  }
}
