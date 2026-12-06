import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-vl-track { position: relative; display: grid; gap: 16px; }
@container (min-width: 860px) { .fl-vl-track { grid-auto-flow: column; grid-auto-columns: 1fr; gap: 14px; } }
.fl-vl-step { position: relative; display: grid; gap: 8px; padding: 22px 20px; border-radius: 26px; background: var(--card); border: 1px solid var(--line); }
.fl-vl-day { display: inline-flex; align-items: center; gap: 8px; color: var(--accent); font-weight: 700; font-size: .82rem; }
.fl-vl-day::before { content: ""; width: 16px; height: 16px; border-radius: 50% 0; background: currentColor; }
.fl-vl-step h3 { font-size: 1.05rem; }
.fl-vl-step p { color: var(--ink-soft); font-size: .9rem; }
.fl-vl-meter { margin-top: auto; height: 8px; border-radius: 999px; background: var(--soft); overflow: hidden; }
.fl-vl-meter i { display: block; height: 100%; width: var(--f); border-radius: inherit; background: linear-gradient(90deg, var(--accent-2), var(--accent)); }
.fl-vl-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 18px; margin-top: 26px; text-align: center; }
.fl-vl-foot strong { font-family: var(--display); font-size: 2.4rem; color: var(--accent-2); line-height: 1; }`;

export default class VaseLife extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-vase-life", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const steps = rows<Record<string, any>>(cfg, "steps")
      .map((row) => ({ day: localizedString(row.day), title: localizedString(row.title), text: localizedString(row.text) }))
      .filter((row) => row.title);
    const fresh = numOf(cfg.fresh_days);
    return html`<section id="care" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        ${steps.length ? html`<ol class="fl-vl-track">${steps.map((row, i) => html`<li class="fl-vl-step fl-rev" style=${`--i:${i}`}>
          ${row.day ? html`<span class="fl-vl-day">${row.day}</span>` : nothing}
          <h3>${row.title}</h3>
          ${row.text ? html`<p>${row.text}</p>` : nothing}
          <span class="fl-vl-meter" aria-hidden="true"><i style=${`--f:${Math.round(100 - (i * 70) / Math.max(1, steps.length - 1))}%`}></i></span>
        </li>`)}</ol>` : emptyCopy()}
        ${fresh ? html`<p class="fl-vl-foot fl-rev"><strong>${localDigits(fresh)}</strong>${localizedString(cfg.fresh_label)}</p>` : nothing}
      </div>
    </section>`;
  }
}
