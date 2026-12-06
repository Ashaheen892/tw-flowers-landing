import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-br { columns: 1; column-gap: 18px; }
@container (min-width: 640px) { .fl-br { columns: 2; } }
@container (min-width: 980px) { .fl-br { columns: 3; } }
.fl-br-item { break-inside: avoid; display: grid; gap: 12px; margin-bottom: 18px; padding: 12px 12px 20px; background: var(--card); border-radius: 6px; box-shadow: 0 18px 30px -26px rgba(0,0,0,.5); }
.fl-br-item:nth-child(3n+1) { transform: rotate(-1.2deg); }
.fl-br-item:nth-child(3n+2) { transform: rotate(1deg); }
.fl-br-item figure { aspect-ratio: 4 / 3; overflow: hidden; border-radius: 3px; background: var(--soft); }
.fl-br-item img { width: 100%; height: 100%; object-fit: cover; }
.fl-br-item p { padding-inline: 6px; font-size: .95rem; }
.fl-br-who { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-inline: 6px; font-size: .84rem; }
.fl-br-who span { color: var(--muted); }
.fl-br-stars { color: var(--accent); letter-spacing: 2px; }`;

export default class BloomReviews extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-bloom-reviews", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text), image: row.image, stars: Math.min(5, Math.max(1, numOf(row.stars, 5))) }))
      .filter((row) => row.text);
    return html`<section id="reviews" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="fl-br">${items.map((row, i) => html`<article class="fl-br-item fl-rev" style=${`--i:${i % 3}`}>
          ${row.image ? html`<figure>${img(row.image, row.name)}</figure>` : nothing}
          <span class="fl-br-stars" aria-label=${t({ ar: `${row.stars} من ٥`, en: `${row.stars} of 5` })}>${"★".repeat(row.stars)}</span>
          <p>${row.text}</p>
          <div class="fl-br-who"><b>${row.name}</b><span>${row.city}</span></div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
