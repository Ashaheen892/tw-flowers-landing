import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-mg { display: grid; gap: 24px; align-items: center; }
@container (min-width: 900px) { .fl-mg { grid-template-columns: 280px 1fr; } }
.fl-mg-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
@container (min-width: 900px) { .fl-mg-tabs { display: grid; gap: 4px; } }
.fl-mg-tabs button { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border: 0; border-radius: 14px; background: none; color: var(--ink-soft); font-weight: 600; text-align: start; cursor: pointer; }
.fl-mg-tabs button i { width: 12px; height: 12px; border-radius: 50% 0; background: var(--dot, var(--accent)); }
.fl-mg-tabs button.is-on { background: var(--card); color: var(--ink); box-shadow: 0 12px 24px -20px rgba(0,0,0,.4); }
.fl-mg-panel { display: grid; gap: 24px; align-items: center; padding: clamp(20px, 4vw, 40px); border-radius: 40px; background: var(--card); }
@container (min-width: 700px) { .fl-mg-panel { grid-template-columns: auto 1fr; } }
.fl-mg-panel figure { width: clamp(180px, 26vw, 260px); aspect-ratio: 1; border-radius: 50% 50% 50% 8px; overflow: hidden; background: var(--soft); justify-self: center; }
.fl-mg-panel img { width: 100%; height: 100%; object-fit: cover; }
.fl-mg-panel h3 { font-family: var(--display); font-size: clamp(1.6rem, 3vw, 2.2rem); color: var(--dot, var(--accent)); }
.fl-mg-panel blockquote { margin: 12px 0 18px; padding-inline-start: 16px; border-inline-start: 3px solid var(--dot, var(--accent)); color: var(--ink-soft); font-size: 1.05rem; }`;

export default class MeaningGuide extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-meaning-guide", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ occasion: localizedString(row.occasion), flower: localizedString(row.flower), meaning: localizedString(row.meaning), color: String(row.color || ""), image: row.image }))
      .filter((row) => row.occasion);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="meaning" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="fl-mg">
          <div class="fl-mg-tabs fl-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${row.color ? `--dot:${row.color}` : ""} @click=${() => { this.at = i; }}><i></i>${row.occasion}</button>`)}</div>
          <div class="fl-mg-panel fl-rev" style=${`--i:1;${item.color ? `--dot:${item.color}` : ""}`} role="tabpanel">
            <figure>${img(item.image, item.flower)}</figure>
            <div><h3>${item.flower}</h3><blockquote>${item.meaning}</blockquote>${renderCta(cfg.button, String(cfg.url || ""), "ghost")}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
