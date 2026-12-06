import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-bp { max-width: 860px; margin-inline: auto; text-align: center; }
.fl-bp > p { margin: 10px auto 0; max-width: 60ch; color: var(--ink-soft); }
.fl-bp-list { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 30px; }
.fl-bp-item { position: relative; display: inline-flex; align-items: center; gap: 10px; padding: 12px 28px; background: var(--card); color: var(--ink); clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0 50%); }
.fl-bp-item img { max-height: 30px; width: auto; }
.fl-bp-item small { color: var(--accent); font-size: .78rem; font-weight: 700; }
.fl-bp-item small::before { content: "·"; margin-inline-end: 8px; color: var(--muted); }`;

export default class BloomPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-bloom-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap fl-bp">
        <div class="fl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="fl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="fl-h2">${localizedString(cfg.title)}</h2>` : nothing}
        </div>
        ${localizedString(cfg.text) ? html`<p class="fl-rev">${localizedString(cfg.text)}</p>` : nothing}
        ${items.length ? html`<div class="fl-bp-list">${items.map((row, at) => row.url
          ? html`<a class="fl-bp-item fl-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="fl-bp-item fl-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
