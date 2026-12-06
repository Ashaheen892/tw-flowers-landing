import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t, isRtl } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.fl-rl-media { position: relative; overflow: hidden; background: #111; }
.fl-rl-media > video, .fl-rl-media > img, .fl-rl-media > iframe, .fl-rl-media > .fl-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.fl-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.fl-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.fl-rl-row { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }
.fl-rl-bub { display: grid; justify-items: center; gap: 8px; width: 110px; padding: 0; border: 0; background: none; color: var(--ink); cursor: pointer; font-size: .84rem; }
.fl-rl-bub span { width: 104px; height: 104px; padding: 4px; border-radius: 50%; background: conic-gradient(var(--accent), var(--accent-2), var(--accent)); }
.fl-rl-bub img, .fl-rl-bub .fl-ph { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 4px solid var(--page); min-height: 0; }
.fl-rl-view { position: fixed; inset: 0; z-index: 120; display: grid; place-items: center; background: rgba(10,6,8,.86); padding: 20px; }
.fl-rl-box { position: relative; width: min(92vw, 380px); aspect-ratio: 9 / 16; border-radius: 22px; overflow: hidden; }
.fl-rl-box .fl-rl-media { position: absolute; inset: 0; }
.fl-rl-bars { position: absolute; z-index: 4; inset: 10px 10px auto; display: flex; gap: 4px; }
.fl-rl-bars i { flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,.35); }
.fl-rl-bars i.is-on { background: #fff; }
.fl-rl-cap { position: absolute; z-index: 4; inset: auto 0 0; display: grid; gap: 8px; padding: 50px 16px 16px; background: linear-gradient(0deg, rgba(0,0,0,.8), transparent); color: #fff; }
.fl-rl-x, .fl-rl-go { position: absolute; z-index: 5; display: grid; place-items: center; width: 42px; height: 42px; border: 0; border-radius: 50%; background: rgba(255,255,255,.92); color: #222; cursor: pointer; font-size: 1.1rem; }
.fl-rl-x { top: 18px; inset-inline-end: 18px; }
.fl-rl-go { top: 50%; margin-top: -21px; }
.fl-rl-go.is-prev { inset-inline-start: max(8px, calc(50% - 250px)); }
.fl-rl-go.is-next { inset-inline-end: max(8px, calc(50% - 250px)); }`;

export default class BloomReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  @state() private view = -1;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="fl-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="fl-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="fl-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "fl-bloom-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;

    const v = this.view;
    const shut = () => { this.view = -1; this.active = -1; };
    const move = (d: number) => { this.view = (v + d + clips.length) % clips.length; this.active = -1; };
    return html`<section id="reels" class=${`fl-root fl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="fl-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="fl-rl-row fl-rev">${clips.map((clip, i) => html`<button type="button" class="fl-rl-bub" @click=${() => { this.view = i; }}><span>${clip.poster ? html`<img src=${clip.poster} alt="" loading="lazy" />` : html`<span class="fl-ph"></span>`}</span>${clip.name}</button>`)}</div>` : emptyCopy()}
      </div>
      ${v >= 0 && clips[v] ? html`<div class="fl-rl-view" role="dialog" aria-modal="true" aria-label=${clips[v].name} @click=${(e: Event) => { if (e.target === e.currentTarget) shut(); }}>
        <button type="button" class="fl-rl-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${shut}>✕</button>
        ${clips.length > 1 ? html`<button type="button" class="fl-rl-go is-prev" aria-label=${t({ ar: "السابق", en: "Previous" })} @click=${() => move(-1)}>${isRtl() ? "›" : "‹"}</button><button type="button" class="fl-rl-go is-next" aria-label=${t({ ar: "التالي", en: "Next" })} @click=${() => move(1)}>${isRtl() ? "‹" : "›"}</button>` : nothing}
        <div class="fl-rl-box">
          <div class="fl-rl-media">${this.media(clips[v], v)}</div>
          <span class="fl-rl-bars" aria-hidden="true">${clips.map((_, i) => html`<i class=${i <= v ? "is-on" : ""}></i>`)}</span>
          <div class="fl-rl-cap"><b>${clips[v].name}</b>${clips[v].detail ? html`<small>${clips[v].detail}</small>` : nothing}${clips[v].button ? renderCta(clips[v].button, clips[v].url, "light") : nothing}</div>
        </div>
      </div>` : nothing}
    </section>`;
  }
}
