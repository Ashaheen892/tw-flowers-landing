import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-ds { display: grid; gap: 18px; max-width: 980px; margin-inline: auto; padding: clamp(20px, 4vw, 40px); border-radius: 36px; background: var(--card); border: 1px solid var(--line); }
.fl-ds-days { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(96px, 1fr); gap: 10px; overflow-x: auto; padding-bottom: 4px; }
.fl-ds-days button { display: grid; gap: 2px; justify-items: center; padding: 14px 8px; border-radius: 22px 22px 22px 6px; border: 1px solid var(--line); background: var(--page); color: var(--ink); cursor: pointer; }
.fl-ds-days button b { font-size: 1.4rem; font-family: var(--display); }
.fl-ds-days button small { color: var(--muted); font-size: .78rem; }
.fl-ds-days button.is-on { background: var(--accent); border-color: var(--accent); color: var(--card); }
.fl-ds-days button.is-on small { color: inherit; opacity: .85; }
.fl-ds-slots { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
.fl-ds-slots button { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px; border-radius: 16px; border: 1.5px dashed var(--line); background: none; color: var(--ink); cursor: pointer; text-align: start; }
.fl-ds-slots button.is-on { border-style: solid; border-color: var(--accent-2); background: color-mix(in srgb, var(--accent-2) 12%, transparent); }
.fl-ds-slots button:disabled { opacity: .4; cursor: not-allowed; text-decoration: line-through; }
.fl-ds-slots em { font-style: normal; font-size: .78rem; color: var(--accent-2); font-weight: 700; }
.fl-ds-sum { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-top: 16px; border-top: 1px solid var(--line); }
.fl-ds-sum p { font-weight: 600; }`;

export default class DeliverySlot extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private day = 0;
  @state() private pick = -1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-delivery-slot", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const count = Math.min(7, Math.max(2, numOf(cfg.days, 4)));
    const slots = rows<Record<string, any>>(cfg, "slots")
      .map((row) => ({ label: localizedString(row.label), until: numOf(row.order_by, 24), fee: localizedString(row.fee) }))
      .filter((row) => row.label);
    const now = new Date();
    const locale = t({ ar: "ar-SA-u-nu-arab", en: "en-GB" });
    const days = Array.from({ length: count }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      const name = i === 0 ? t({ ar: "اليوم", en: "Today" }) : i === 1 ? t({ ar: "غداً", en: "Tomorrow" }) : d.toLocaleDateString(locale, { weekday: "long" });
      return { name, num: d.toLocaleDateString(locale, { day: "numeric" }), month: d.toLocaleDateString(locale, { month: "short" }) };
    });
    const di = Math.min(this.day, count - 1);
    const hour = now.getHours() + now.getMinutes() / 60;
    const closed = (i: number) => di === 0 && hour >= slots[i].until;
    const si = this.pick >= 0 && this.pick < slots.length && !closed(this.pick) ? this.pick : -1;
    return html`<section id="delivery" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        <div class="fl-ds fl-rev">
          <div class="fl-ds-days" role="group" aria-label=${t({ ar: "يوم التوصيل", en: "Delivery day" })}>${days.map((d, i) => html`<button type="button" class=${i === di ? "is-on" : ""} aria-pressed=${i === di ? "true" : "false"} @click=${() => { this.day = i; this.pick = -1; }}><small>${d.name}</small><b>${d.num}</b><small>${d.month}</small></button>`)}</div>
          ${slots.length ? html`<div class="fl-ds-slots">${slots.map((row, i) => html`<button type="button" ?disabled=${closed(i)} class=${i === si ? "is-on" : ""} aria-pressed=${i === si ? "true" : "false"} @click=${() => { this.pick = i; }}><span>${row.label}</span>${row.fee ? html`<em>${row.fee}</em>` : nothing}</button>`)}</div>` : emptyCopy()}
          <div class="fl-ds-sum">
            <p aria-live="polite">${si >= 0 ? `${days[di].name} · ${slots[si].label}` : localizedString(cfg.pick_hint)}</p>
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
        </div>
      </div>
    </section>`;
  }
}
