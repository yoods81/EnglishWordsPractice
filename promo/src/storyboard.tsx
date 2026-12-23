// Draws any script table (scene · time · screen · narration · caption) in any ratio.
// Props are made from the .md table by .claude/skills/promo-video/scripts/storyboard.mjs.
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Audio, Img, Sequence, cancelRender, continueRender, delayRender, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, FontFace } from "./kit";
import { CoinCounter, CoinRain, Cut, Tap } from "./script30";
import { BG, INK, MINT, Music } from "./trial";
import { Card } from "./cards";
import { Format, LAYOUTS, Layout } from "./layout";

export type CutSpec = { clip: string; from: number; rate: number; start: number; dur: number; taps: Tap[]; coins?: number };
export type SceneSpec = { start: number; dur: number; card?: string; cuts?: CutSpec[]; caption?: { text: string; start: number } };
export type Board = {
  format: Format; frames: number; scenes: SceneSpec[]; loud: number;
  voice: { src: string; start: number }[]; sfx: { src: string; start: number; volume: number }[];
};
export const SAMPLE: Board = { format: "9x16", frames: 60, loud: 0, scenes: [{ start: 0, dur: 60, card: "end" }], voice: [], sfx: [] };
export const storyboardMeta = ({ props }: { props: any }) => {
  const L = LAYOUTS[props.format as Format];
  return { width: L.width, height: L.height, durationInFrames: props.frames, fps: 30 };
};

// Caption in the empty area next to the app. Starts at the layout's size, shrinks until it fits, and stops the render
// if it still does not fit at the smallest readable size, so a caption can never spill over the app.
const FitCaption: React.FC<{ text: string; L: Layout }> = ({ text, L }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 13, mass: 0.6 } });
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(L.capSize);
  const [handle] = useState(() => delayRender(`fit caption "${text}"`));
  useLayoutEffect(() => {
    document.fonts.load(`700 ${L.capSize}px Fredoka`).then(() => {
      const el = ref.current; if (!el) return;
      let n = L.capSize;
      for (; n >= L.capMin; n -= 2) {
        el.style.fontSize = `${n}px`;
        if (el.offsetWidth <= L.caption.w && el.scrollWidth <= el.clientWidth + 1 && el.offsetHeight <= L.caption.h) break;
      }
      if (n < L.capMin) return cancelRender(new Error(`Caption does not fit its area, shorten it: "${text}"`));
      setSize(n); continueRender(handle);
    }).catch((e) => cancelRender(e));
  }, []);
  const box: React.CSSProperties = L.wrap
    ? { color: INK, lineHeight: 1.12, letterSpacing: -1, textWrap: "balance" as any }
    : { background: "rgba(16,58,48,0.94)", color: "#fff", lineHeight: 1.12, padding: "13px 34px", borderRadius: 26, whiteSpace: "nowrap", boxShadow: "0 6px 0 rgba(4,30,24,0.5), 0 14px 30px rgba(0,0,0,0.22)" };
  return (
    <div style={{ position: "absolute", left: L.caption.x, top: L.caption.y, width: L.caption.w, height: L.caption.h, display: "flex", justifyContent: "center", alignItems: "center",
      transform: `translateY(${(1 - s) * 30}px) scale(${0.85 + 0.15 * s})`, opacity: s }}>
      <div ref={ref} style={{ fontFamily: FONT, fontWeight: 700, fontSize: size, textAlign: "center", ...box }}>
        {text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith("*") ? <span key={i} style={{ color: L.wrap ? MINT : "#ffc94a", display: L.wrap ? "inline-block" : undefined }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))}
      </div>
    </div>
  );
};

const AppScreen: React.FC<{ L: Layout; children: React.ReactNode }> = ({ L, children }) => (
  <div style={{ position: "absolute", left: L.app.x, top: L.app.y, width: L.app.w, height: L.app.h, borderRadius: 30, overflow: "hidden", boxShadow: "0 10px 30px rgba(11,107,87,0.25)" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${L.scale})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);

export const Storyboard: React.FC<any> = (props) => {
  const b = props as Board; const L = LAYOUTS[b.format];
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT }}>
      <FontFace />
      {b.scenes.map((s, i) => (
        <Sequence key={i} from={s.start} durationInFrames={s.dur}>
          {s.card ? <Card name={s.card} format={b.format} /> : (
            <AbsoluteFill style={{ background: BG }}>
              {/* the koala keeps the wide layout's left side company, under the caption */}
              {b.format === "16x9" ? <Img src={staticFile("img/koala.webp")} style={{ position: "absolute", left: 430, top: 560, width: 360, transform: `rotate(${Math.sin(f / 9) * 2}deg)`, transformOrigin: "50% 100%" }} /> : null}
              {(s.cuts || []).map((c, j) => (
                <Sequence key={j} from={c.start} durationInFrames={c.dur}>
                  <AppScreen L={L}>
                    <Cut clip={`${c.clip}.mp4`} data={{ taps: c.taps }} from={c.from} rate={c.rate} dur={c.dur} ring={L.ring} />
                    {c.coins ? <><CoinRain /><CoinCounter to={c.coins} /></> : null}
                  </AppScreen>
                </Sequence>
              ))}
            </AbsoluteFill>
          )}
          {s.caption ? <Sequence from={s.caption.start}><FitCaption text={s.caption.text} L={L} /></Sequence> : null}
        </Sequence>
      ))}
      <Music end={b.frames} loud={b.loud} />
      {b.voice.map((v, i) => <Sequence key={`v${i}`} from={v.start}><Audio src={staticFile(v.src)} /></Sequence>)}
      {b.sfx.map((x, i) => <Sequence key={`x${i}`} from={x.start}><Audio src={staticFile(`audio/${x.src}.wav`)} volume={x.volume} /></Sequence>)}
    </AbsoluteFill>
  );
};
