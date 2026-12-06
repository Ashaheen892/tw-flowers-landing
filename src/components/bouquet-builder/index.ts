import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-bb { display: grid; gap: 22px; }
@container (min-width: 900px) { .fl-bb { grid-template-columns: .9fr 1.1fr; align-items: start; } }
.fl-bb-stage { position: relative; display: grid; place-items: center; padding: 28px; border-radius: 40px; background: radial-gradient(circle at 50% 40%, var(--wrap, var(--soft-2)) 0 46%, var(--soft) 47%); transition: background .4s; }
.fl-bb-stage figure { width: min(100%, 360px); aspect-ratio: 1; border-radius: 50%; overflow: hidden; border: 10px solid var(--card); box-shadow: 0 30px 50px -36px rgba(0,0,0,.5); }
.fl-bb-stage img { width: 100%; height: 100%; object-fit: cover; }
.fl-bb-stems { position: absolute; top: 22px; inset-inline-start: 22px; padding: 8px 14px; border-radius: 16px; background: var(--card); font-weight: 700; font-size: .85rem; }
.fl-bb-panel { display: grid; gap: 24px; }
.fl-bb-step { display: grid; gap: 12px; }
.fl-bb-step > b { display: flex; align-items: center; gap: 10px; font-size: .95rem; }
.fl-bb-step > b span { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--accent); color: var(--card); font-size: .8rem; }
.fl-bb-sizes { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }
.fl-bb-sizes button { display: grid; gap: 2px; padding: 14px; border-radius: 20px; border: 1.5px solid var(--line); background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.fl-bb-sizes button small { color: var(--muted); }
.fl-bb-sizes button.is-on { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
.fl-bb-wraps { display: flex; flex-wrap: wrap; gap: 12px; }
.fl-bb-wraps button { display: grid; justify-items: center; gap: 6px; border: 0; background: none; color: var(--ink-soft); font-size: .78rem; cursor: pointer; }
.fl-bb-wraps i { width: 44px; height: 44px; border-radius: 50% 0 50% 50%; border: 3px solid var(--card); box-shadow: 0 0 0 1px var(--line); }
.fl-bb-wraps button.is-on i { box-shadow: 0 0 0 2px var(--accent); }
.fl-bb-extras { display: grid; gap: 8px; }
.fl-bb-extras label { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 16px; background: var(--card); cursor: pointer; }
.fl-bb-extras input { width: 20px; height: 20px; accent-color: var(--accent); }
.fl-bb-extras em { margin-inline-start: auto; font-style: normal; color: var(--accent-2); font-weight: 700; }
.fl-bb-total { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding: 18px 22px; border-radius: 24px; background: var(--accent-2); color: var(--card); }
.fl-bb-total strong { font-size: 1.6rem; }`;

export default class BouquetBuilder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private size = 1;
  @state() private wrap = 0;
  @state() private extras: number[] = [];

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-bouquet-builder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const sizes = rows<Record<string, any>>(cfg, "sizes")
      .map((row) => ({ name: localizedString(row.name), stems: localizedString(row.stems), price: numOf(row.price), image: String(row.image || "") }))
      .filter((row) => row.name);
    const wraps = rows<Record<string, any>>(cfg, "wraps").map((row) => ({ name: localizedString(row.name), color: String(row.color || "") })).filter((row) => row.name);
    const extras = rows<Record<string, any>>(cfg, "extras").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name);
    if (!sizes.length) return html`<section id="builder" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}><div class="fl-wrap">${heading(cfg)}${emptyCopy()}</div></section>`;
    const si = Math.min(this.size, sizes.length - 1);
    const wi = Math.min(this.wrap, Math.max(0, wraps.length - 1));
    const size = sizes[si];
    const total = size.price + this.extras.filter((i) => i < extras.length).reduce((sum, i) => sum + extras[i].price, 0);
    const toggle = (i: number) => { this.extras = this.extras.includes(i) ? this.extras.filter((x) => x !== i) : [...this.extras, i]; };
    return html`<section id="builder" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        <div class="fl-bb">
          <div class="fl-bb-stage fl-rev" style=${wraps[wi]?.color ? `--wrap:${wraps[wi].color}` : ""}>
            <figure>${img(size.image || cfg.image, size.name)}</figure>
            ${size.stems ? html`<span class="fl-bb-stems">${size.stems}</span>` : nothing}
          </div>
          <div class="fl-bb-panel fl-rev" style="--i:1">
            <div class="fl-bb-step"><b><span>${localDigits(1)}</span>${t({ ar: "الحجم", en: "Size" })}</b>
              <div class="fl-bb-sizes">${sizes.map((row, i) => html`<button type="button" class=${i === si ? "is-on" : ""} aria-pressed=${i === si ? "true" : "false"} @click=${() => { this.size = i; }}><b>${row.name}</b><small>${priceText(row.price)}</small></button>`)}</div></div>
            ${wraps.length ? html`<div class="fl-bb-step"><b><span>${localDigits(2)}</span>${t({ ar: "لون التغليف", en: "Wrap colour" })}</b>
              <div class="fl-bb-wraps">${wraps.map((row, i) => html`<button type="button" class=${i === wi ? "is-on" : ""} aria-pressed=${i === wi ? "true" : "false"} @click=${() => { this.wrap = i; }}><i style=${`background:${row.color || "#eee"}`}></i>${row.name}</button>`)}</div></div>` : nothing}
            ${extras.length ? html`<div class="fl-bb-step"><b><span>${localDigits(3)}</span>${t({ ar: "إضافات", en: "Add-ons" })}</b>
              <div class="fl-bb-extras">${extras.map((row, i) => html`<label><input type="checkbox" .checked=${this.extras.includes(i)} @change=${() => toggle(i)} />${row.name}<em>+ ${priceText(row.price)}</em></label>`)}</div></div>` : nothing}
            <div class="fl-bb-total" aria-live="polite"><span>${t({ ar: "المجموع", en: "Total" })} <strong>${priceText(total)}</strong></span>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
          </div>
        </div>
      </div>
    </section>`;
  }
}
