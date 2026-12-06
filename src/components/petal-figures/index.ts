import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.fl-pf { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(16px, 3vw, 34px); }
.fl-pf-item { display: grid; justify-items: center; gap: 12px; width: 170px; text-align: center; }
.fl-pf-shape { display: grid; place-items: center; width: 138px; height: 138px; border-radius: 50% 0 50% 50%; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); transform: rotate(-45deg); }
.fl-pf-item:nth-child(even) .fl-pf-shape { background: var(--accent); color: var(--card); box-shadow: none; }
.fl-pf-num { transform: rotate(45deg); font-family: var(--display); font-size: 2rem; line-height: 1; }
.fl-pf-item span { color: var(--ink-soft); font-size: .9rem; }`;

export default class PetalFigures extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".fl-pf-num");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-petal-figures", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="fl-pf">${items.map((row, at) => html`<div class="fl-pf-item fl-rev" style=${`--i:${at}`}><span class="fl-pf-shape"><b class="fl-pf-num" .textContent=${row.value}></b></span><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
