import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.fl-cn { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .fl-cn { grid-template-columns: 1fr 1fr; } }
.fl-cn-form { display: grid; gap: 14px; }
.fl-cn-form label { display: grid; gap: 6px; font-weight: 600; font-size: .9rem; }
.fl-cn-form input, .fl-cn-form textarea { width: 100%; padding: 12px 16px; border-radius: 16px; border: 1px solid var(--line); background: var(--card); color: var(--ink); font: inherit; resize: vertical; }
.fl-cn-form textarea { min-height: 120px; }
.fl-cn-count { justify-self: end; color: var(--muted); font-size: .78rem; }
.fl-cn-looks { display: flex; gap: 10px; flex-wrap: wrap; }
.fl-cn-looks button { padding: 8px 16px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); color: var(--ink); cursor: pointer; }
.fl-cn-looks button.is-on { background: var(--ink); color: var(--page); border-color: var(--ink); }
.fl-cn-env { position: relative; padding: 50px 26px 26px; border-radius: 10px; background: color-mix(in srgb, var(--accent) 22%, var(--soft)); }
.fl-cn-env::before { content: ""; position: absolute; inset: 0 0 auto; height: 70px; background: color-mix(in srgb, var(--accent) 35%, var(--soft)); clip-path: polygon(0 0, 100% 0, 50% 100%); border-radius: 10px 10px 0 0; }
.fl-cn-card { position: relative; display: grid; gap: 14px; min-height: 260px; padding: 32px 28px; border-radius: 6px; background: var(--cb, #fff); color: var(--ci, #2b1d22); box-shadow: 0 24px 40px -30px rgba(0,0,0,.6); transform: rotate(-2deg); }
.fl-cn-card small { font-size: .82rem; opacity: .7; }
.fl-cn-card p { font-family: var(--display); font-size: 1.35rem; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
.fl-cn-card b { justify-self: end; font-family: var(--display); font-size: 1.1rem; }
.fl-cn-card::after { content: ""; position: absolute; top: 14px; inset-inline-end: 16px; width: 26px; height: 26px; border-radius: 50% 0; background: var(--ci, #c2456b); opacity: .3; }`;

export default class CardNote extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private msg: string | null = null;
  @state() private to = "";
  @state() private from = "";
  @state() private look = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-card-note", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const max = Math.max(40, numOf(cfg.max_chars, 180));
    const looks = rows<Record<string, any>>(cfg, "looks").map((row) => ({ name: localizedString(row.name), bg: String(row.bg || ""), ink: String(row.ink || "") })).filter((row) => row.name);
    const li = Math.min(this.look, Math.max(0, looks.length - 1));
    const msg = (this.msg ?? localizedString(cfg.sample)).slice(0, max);
    const look = looks[li];
    return html`<section id="card" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap fl-cn">
        <div class="fl-rev">
          ${heading(cfg, "is-start")}
          <div class="fl-cn-form">
            <label>${t({ ar: "إلى", en: "To" })}<input type="text" maxlength="40" .value=${this.to} placeholder=${localizedString(cfg.to_hint)} @input=${(e: Event) => { this.to = (e.target as HTMLInputElement).value; }} /></label>
            <label>${t({ ar: "نص البطاقة", en: "Card message" })}<textarea maxlength=${max} .value=${msg} @input=${(e: Event) => { this.msg = (e.target as HTMLTextAreaElement).value; }}></textarea></label>
            <span class="fl-cn-count">${localDigits(msg.length)} / ${localDigits(max)}</span>
            <label>${t({ ar: "من", en: "From" })}<input type="text" maxlength="40" .value=${this.from} placeholder=${localizedString(cfg.from_hint)} @input=${(e: Event) => { this.from = (e.target as HTMLInputElement).value; }} /></label>
            ${looks.length > 1 ? html`<div class="fl-cn-looks" role="group">${looks.map((row, i) => html`<button type="button" class=${i === li ? "is-on" : ""} aria-pressed=${i === li ? "true" : "false"} @click=${() => { this.look = i; }}>${row.name}</button>`)}</div>` : nothing}
          </div>
        </div>
        <div class="fl-cn-env fl-rev" style="--i:1">
          <div class="fl-cn-card" style=${look ? `--cb:${look.bg || "#fff"};--ci:${look.ink || "#2b1d22"}` : ""}>
            <small>${t({ ar: "إلى", en: "To" })} ${this.to || localizedString(cfg.to_hint)}</small>
            <p>${msg}</p>
            <b>${this.from || localizedString(cfg.from_hint)}</b>
          </div>
        </div>
      </div>
    </section>`;
  }
}
