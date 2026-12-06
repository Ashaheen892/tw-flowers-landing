import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-bq { display: grid; gap: 26px; }
@container (min-width: 880px) { .fl-bq { grid-template-columns: .8fr 1.2fr; align-items: start; } .fl-bq-head { position: sticky; top: 110px; } }
.fl-bq-list { display: grid; }
.fl-bq-list details { border-bottom: 1px solid var(--line); }
.fl-bq-list summary { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 2px; cursor: pointer; font-weight: 700; font-size: 1.02rem; }
.fl-bq-list summary::-webkit-details-marker { display: none; }
.fl-bq-list summary i { flex: none; position: relative; width: 26px; height: 26px; border-radius: 50% 0; background: var(--soft); transition: transform .35s, background .35s; }
.fl-bq-list summary i::before, .fl-bq-list summary i::after { content: ""; position: absolute; top: 50%; left: 50%; width: 10px; height: 2px; margin: -1px 0 0 -5px; background: var(--accent); }
.fl-bq-list summary i::after { transform: rotate(90deg); transition: transform .35s; }
.fl-bq-list details[open] summary i { transform: rotate(90deg); background: var(--accent); }
.fl-bq-list details[open] summary i::before, .fl-bq-list details[open] summary i::after { background: var(--card); }
.fl-bq-list details[open] summary i::after { transform: rotate(0); }
.fl-bq-list p { padding: 0 2px 20px; color: var(--ink-soft); }`;

export default class BloomFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-bloom-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap fl-bq">
        <div class="fl-bq-head fl-rev">${heading(cfg, "is-start")}${renderCta(cfg.button, String(cfg.url || "#contact"), "ghost")}</div>
        ${items.length ? html`<div class="fl-bq-list">${items.map((row, at) => html`<details class="fl-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}<i aria-hidden="true"></i></summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
