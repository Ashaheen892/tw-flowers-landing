import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
@keyframes fl-fall { 0% { transform: translateY(-20px) rotate(0); } 50% { transform: translateY(20px) rotate(120deg); } 100% { transform: translateY(-20px) rotate(360deg); } }`;

export default class BloomHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-bloom-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const old = numOf(cfg.old_price);
    const chips = rows<Record<string, any>>(cfg, "chips").map((row) => localizedString(row.label)).filter(Boolean);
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
}
