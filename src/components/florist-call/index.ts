import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.fl-fc { display: grid; gap: 28px; align-items: center; }
@container (min-width: 880px) { .fl-fc { grid-template-columns: 1fr 1fr; } }
.fl-fc-copy .fl-h2 { font-size: clamp(2rem, 4.6vw, 3.2rem); }
.fl-fc-copy p { margin-top: 10px; color: var(--ink-soft); }
.fl-fc-hours { display: inline-block; margin-top: 16px; padding: 6px 14px; border-radius: 999px; background: color-mix(in srgb, var(--accent-2) 14%, transparent); color: var(--accent-2); font-weight: 700; font-size: .84rem; }
.fl-fc-acts { display: grid; gap: 14px; }
.fl-fc-acts a { position: relative; display: grid; gap: 2px; padding: 30px 24px 18px; border-radius: 8px; background: var(--card); color: var(--ink); overflow: hidden; box-shadow: 0 18px 30px -26px rgba(0,0,0,.5); transition: transform .3s; }
.fl-fc-acts a::before { content: ""; position: absolute; inset: 0 0 auto; height: 18px; background: color-mix(in srgb, var(--accent) 30%, var(--soft)); clip-path: polygon(0 0, 100% 0, 50% 100%); }
.fl-fc-acts a:hover { transform: translateY(-3px) rotate(-.6deg); }
.fl-fc-acts small { color: var(--accent); font-weight: 700; font-size: .78rem; }
.fl-fc-acts b { overflow-wrap: anywhere; font-size: 1.05rem; }`;

export default class FloristCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-florist-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="fl-wrap fl-fc">
        <div class="fl-fc-copy fl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="fl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="fl-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
          ${localizedString(cfg.hours) ? html`<span class="fl-fc-hours">${localizedString(cfg.hours)}</span>` : nothing}
        </div>
        ${actions.length ? html`<div class="fl-fc-acts fl-rev" style="--i:1">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
