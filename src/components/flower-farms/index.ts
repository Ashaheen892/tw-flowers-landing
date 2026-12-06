import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-ff { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(170px, 210px); gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px 2px 18px; }
.fl-ff-item { scroll-snap-align: start; display: grid; gap: 10px; justify-items: center; text-align: center; color: var(--ink); }
.fl-ff-item figure { width: 100%; aspect-ratio: 3 / 4; border-radius: 999px 999px 18px 18px; overflow: hidden; background: var(--soft); }
.fl-ff-item img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.fl-ff-item:hover img { transform: scale(1.06); }
.fl-ff-item figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.6rem; color: var(--accent); }
.fl-ff-tag { position: relative; padding: 4px 16px 4px 22px; border-radius: 4px; background: var(--accent-2); color: var(--card); font-size: .86rem; font-weight: 700; }
.fl-ff-tag::before { content: ""; position: absolute; inset-inline-start: 7px; top: 50%; width: 7px; height: 7px; margin-top: -3.5px; border-radius: 50%; background: var(--page); }
.fl-ff-item small { color: var(--muted); font-size: .8rem; }`;

export default class FlowerFarms extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-flower-farms", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>
      ${row.name ? html`<b class="fl-ff-tag">${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="fl-ff">${items.map((row, at) => row.url
          ? html`<a class="fl-ff-item fl-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="fl-ff-item fl-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
