// 30-second short from the parent's script (Snap it. Learn it. Decorate it.).
// The app fills the whole 9:16 frame (recorded at 390x693 CSS px = 1080x1920), with tap markers and gentle zooms
// so every step of the app is easy to follow.
import React from "react";
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing,
} from "remotion";
import { FONT, FontFace } from "./kit";
import extract from "./data/extract.json";
import flash from "./data/flash.json";
import quiz from "./data/quiz.json";
import spell from "./data/spell.json";
import wardrobe from "./data/wardrobe.json";
import house from "./data/house.json";

const FPS = 30;
export type Tap = { t: number; x: number; y: number; drag?: number[] };
type Clip = { taps: Tap[] };
type Cam = { t: number; s: number; x: number; y: number };

const GOLD = "#ffc94a";
const INK = "#103a30";

// ---------- one cut of a recorded clip ----------
// from: source second the cut starts at · rate: playback speed · dur: frames · cam: zoom keyframes in source seconds.
export const Cut: React.FC<{ clip: string; data?: Clip; from: number; rate?: number; dur: number; cam?: Cam[]; taps?: "all" | "drag" | "none"; tapFilter?: (t: Tap) => boolean; ring?: number }> = ({
  clip, data, from, rate = 1, dur, cam, taps = "all", tapFilter, ring = 1,
}) => {
  const f = useCurrentFrame();
  const srcNow = from + (f / FPS) * rate;
  let s = 1, x = 540, y = 960;
  if (cam && cam.length) {
    const ts = cam.map((c) => c.t);
    const opt = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: Easing.inOut(Easing.cubic) };
    if (cam.length === 1) ({ s, x, y } = cam[0]);
    else { s = interpolate(srcNow, ts, cam.map((c) => c.s), opt); x = interpolate(srcNow, ts, cam.map((c) => c.x), opt); y = interpolate(srcNow, ts, cam.map((c) => c.y), opt); }
  }
  const end = from + (dur / FPS) * rate;
  const list = (data?.taps || []).filter((t) => t.t >= from - 0.05 && t.t <= end && (taps === "all" || (taps === "drag" && t.drag)) && (!tapFilter || tapFilter(t)));
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#eaf7f2" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${s})`, transformOrigin: `${x}px ${y}px` }}>
        <OffthreadVideo src={staticFile(`clips30/${clip}`)} startFrom={Math.round(from * FPS)} playbackRate={rate} muted style={{ width: 1080, height: 1920 }} />
        {taps !== "none" && list.map((t, i) => <TapMark key={i} tap={t} at={((t.t - from) / rate) * FPS} rate={rate} k={ring} />)}
      </div>
    </AbsoluteFill>
  );
};

// A finger-press marker: a soft dot that presses down and a ring that spreads out. Drags show the dot travelling.
// k enlarges the marker when the app screen itself is shown small (4:5, 16:9).
const TapMark: React.FC<{ tap: Tap; at: number; rate: number; k?: number }> = ({ tap, at, rate, k: ring = 1 }) => {
  const f = useCurrentFrame() - at;
  // finger dot: white rim + dark-green outline so it reads on light mint, cream and dark buttons alike
  const Dot: React.FC<{ x: number; y: number; o: number; sc?: number }> = ({ x, y, o, sc = 1 }) => (
    <div style={{ position: "absolute", left: x - 46, top: y - 46, width: 92, height: 92, borderRadius: 46, background: "rgba(2,195,154,0.38)", border: "8px solid #ffffff",
      boxShadow: "0 0 0 6px #0b4f41, 0 10px 24px rgba(0,0,0,0.38)", opacity: o, transform: `scale(${sc * ring})`, boxSizing: "border-box" }} />
  );
  const Pulse: React.FC<{ x: number; y: number; g: number }> = ({ x, y, g }) => {
    if (g < 0 || g > 18) return null;
    const r = interpolate(g, [0, 18], [46, 150]); const o = interpolate(g, [0, 18], [1, 0]);
    return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, border: "10px solid #f5a623", boxShadow: "0 0 0 4px rgba(11,79,65,0.55)", opacity: o, transform: `scale(${ring})`, boxSizing: "border-box" }} />;
  };
  if (tap.drag) {
    const travel = (0.6 / rate) * FPS;
    if (f < -8 || f > travel + 18) return null;
    const k = interpolate(f, [0, travel], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
    const px = tap.x + (tap.drag[0] - tap.x) * k, py = tap.y + (tap.drag[1] - tap.y) * k;
    const o = interpolate(f, [-8, -3, travel + 6, travel + 18], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return <><Pulse x={tap.x} y={tap.y} g={f} /><Dot x={px} y={py} o={o} /><Pulse x={tap.drag[0]} y={tap.drag[1]} g={f - travel} /></>;
  }
  if (f < -9 || f > 22) return null;
  const sc = interpolate(f, [-9, 0, 5, 22], [1.25, 0.82, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const o = interpolate(f, [-9, -5, 14, 22], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <><Pulse x={tap.x} y={tap.y} g={f} /><Dot x={tap.x} y={tap.y} o={o} sc={sc} /></>;
};

// ---------- captions (big, word groups, inside the safe area) ----------
export const Caption: React.FC<{ text: string; y?: number; delay?: number; size?: number }> = ({ text, y = 1420, delay = 0, size = 52 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - delay, fps, config: { damping: 13, mass: 0.6 } });
  const parts = text.split(/(\*[^*]+\*)/);
  return (
    <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${(1 - s) * 30}px) scale(${0.85 + 0.15 * s})`, opacity: s }}>
      <div style={{ background: "rgba(16,58,48,0.94)", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.12, padding: "13px 34px", borderRadius: 26, whiteSpace: "nowrap", textAlign: "center", boxShadow: "0 6px 0 rgba(4,30,24,0.5), 0 14px 30px rgba(0,0,0,0.22)" }}>
        {parts.map((p, i) => (p.startsWith("*") ? <span key={i} style={{ color: GOLD }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))}
      </div>
    </div>
  );
};

// ---------- coin counter for the quiz result (never cut short) ----------
export const CoinCounter: React.FC<{ to: number }> = ({ to }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const v = Math.round(interpolate(f, [6, 40], [0, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  const s = spring({ frame: f, fps, config: { damping: 10, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", top: 1336, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${s})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#fff8e6", borderRadius: 40, padding: "6px 34px 6px 18px", boxShadow: "0 6px 0 #e2a000, 0 12px 24px rgba(0,0,0,0.2)", fontFamily: FONT, fontWeight: 700, fontSize: 70, color: "#b77600" }}>
        <CoinDot size={78} /> +{v}
      </div>
    </div>
  );
};
export const CoinDot: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: "radial-gradient(circle at 35% 30%, #fff3b0 0%, #ffd23f 40%, #e2a000 100%)", border: `${size / 13}px solid #c98a00`, boxSizing: "border-box", boxShadow: `0 ${size / 16}px 0 #a06d00` }} />
);
export const CoinRain: React.FC<{ n?: number }> = ({ n = 16 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const x = 60 + ((i * 397) % 960), d = (i % 5) * 4, sp = 28 + (i % 4) * 7;
        const y = -120 + (f - d) * sp; const o = interpolate(f - d, [0, 4, 40, 50], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <div key={i} style={{ position: "absolute", left: x, top: y, opacity: o, transform: `rotate(${(f + i * 20) * 6}deg) scaleX(${0.6 + 0.4 * Math.abs(Math.sin((f + i) / 4))})` }}><CoinDot size={70} /></div>;
      })}
    </>
  );
};

// ---------- scene 1: the homework hook (no live footage: the page, a stuck pencil, then a photo is snapped) ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 88], [1.0, 1.12], { extrapolateRight: "clamp" });
  const pencilX = interpolate(f, [0, 30, 44], [200, 560, 610], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const pencilY = interpolate(f, [0, 30, 44], [240, 470, 612], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const wobble = f > 40 && f < 85 ? Math.sin(f / 2.2) * 5 : 0;
  const finder = interpolate(f, [52, 64], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flashO = interpolate(f, [90, 92, 104], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shrink = interpolate(f, [100, 120], [1, 0.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const moveY = interpolate(f, [100, 120], [0, -520], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const q = (i: number) => interpolate(f, [44 + i * 6, 54 + i * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(130% 90% at 50% 30%, #f3dfba 0%, #d9b98a 60%, #b9935f 100%)", fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 40, top: 560, width: 1000, transform: `translateY(${moveY}px) scale(${zoom * shrink})`, transformOrigin: "50% 40%" }}>
        <Img src={staticFile("img/homework.jpg")} style={{ width: 1000, borderRadius: 18, boxShadow: "0 30px 60px rgba(60,35,10,0.35)" }} />
        {/* pencil hovering over a tricky word, then stuck */}
        <div style={{ position: "absolute", left: pencilX, top: pencilY + wobble, fontSize: 110, transform: "rotate(200deg)", opacity: shrink > 0.9 ? 1 : 0 }}>✏️</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 740 + i * 75, top: 640 - i * 22, fontSize: 90, fontWeight: 700, color: "#e0582f", opacity: q(i) * (shrink > 0.9 ? 1 : 0), transform: `scale(${q(i)})` }}>?</div>)}
      </div>
      {/* phone camera viewfinder */}
      <div style={{ position: "absolute", left: 70, top: 470, width: 940, height: 860, opacity: finder * (f < 100 ? 1 : 0) }}>
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
          <div key={i} style={{ position: "absolute", left: cx ? undefined : 0, right: cx ? 0 : undefined, top: cy ? undefined : 0, bottom: cy ? 0 : undefined, width: 120, height: 120,
            borderLeft: cx ? "none" : "12px solid #fff", borderRight: cx ? "12px solid #fff" : "none", borderTop: cy ? "none" : "12px solid #fff", borderBottom: cy ? "12px solid #fff" : "none", borderRadius: 18 }} />
        ))}
        <div style={{ position: "absolute", left: "50%", bottom: -170, marginLeft: -66, width: 132, height: 132, borderRadius: 66, border: "10px solid #fff", background: f >= 88 ? "#fff" : "rgba(255,255,255,0.35)" }} />
      </div>
      <Caption text="Stuck on *homework words?*" y={200} delay={4} size={64} />
      <AbsoluteFill style={{ background: "#fff", opacity: flashO }} />
    </AbsoluteFill>
  );
};

// The snapped photo landing in the app's file chip at the start of scene 2.
const PhotoLand: React.FC = () => {
  // after the "Choose Photo or File" press, the snapped photo slides in from the left onto the file chip (never over the button)
  const f = useCurrentFrame() - 8;
  if (f < 0 || f > 16) return null;
  const k = interpolate(f, [0, 12], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const o = interpolate(f, [0, 2, 10, 16], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = 200 - 110 * k;
  return <Img src={staticFile("img/homework.jpg")} style={{ position: "absolute", width: w, left: interpolate(k, [0, 1], [-220, 330]), top: 461 - w * 0.375, opacity: o, borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }} />;
};

// ---------- scene 6: end card (static, readable for 4 seconds) ----------
const EndCard: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 0%, #ffffff 0%, #eaf7f2 55%, #d4f1e6 100%)", fontFamily: FONT, color: "#16312b", alignItems: "center" }}>
    <Img src={staticFile("img/koala.webp")} style={{ position: "absolute", top: 260, width: 380 }} />
    <div style={{ position: "absolute", top: 800, fontSize: 104, fontWeight: 700, letterSpacing: -1, color: "#16312b" }}>Koala Study Mate</div>
    <div style={{ position: "absolute", top: 950, background: "linear-gradient(180deg, #ffbd3a 0%, #f5a623 100%)", color: "#3b2500", fontSize: 84, fontWeight: 700, padding: "18px 60px", borderRadius: 36, boxShadow: "0 10px 0 #d98a0b" }}>First month FREE</div>
    <div style={{ position: "absolute", top: 1120, fontSize: 68, fontWeight: 700, color: "#0b7a62" }}>No card needed</div>
    <div style={{ position: "absolute", top: 1230, fontSize: 62, fontWeight: 600, color: "#16312b" }}>koalastudymate.com</div>
    <div style={{ position: "absolute", top: 1350, fontSize: 46, fontWeight: 600, color: "#5c6965" }}>Snap it. Learn it. Decorate it.</div>
  </AbsoluteFill>
);

// Mint-band layout: the app screen sits at 88% under a top mint band that holds the captions,
// so captions never cover the app and can appear with the narration.
const BAND = 215, SC = 0.88;
export const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 0%, #ffffff 0%, #eaf7f2 55%, #d4f1e6 100%)" }}>
    <div style={{ position: "absolute", left: (1080 - 1080 * SC) / 2, top: BAND, width: 1080 * SC, height: 1920 * SC, borderRadius: 30, overflow: "hidden", boxShadow: "0 10px 30px rgba(11,107,87,0.25)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${SC})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  </AbsoluteFill>
);
export const CAP_Y = 62;

// source-second → frame inside a cut
export const at = (src: number, from: number, rate = 1) => Math.round(((src - from) / rate) * FPS);

export const Script30: React.FC = () => {
  // Scene starts (frames): 1 hook 0 · 2 extract 120 · 3 cards 270 · 4 quiz 420 · 5 room 630 · 6 end 780
  const S2 = 120, S3 = 270, S4 = 420, S5 = 630, S6 = 780;
  // scene 4 cuts
  const qHold = S4, qPlay = S4 + 30, sp = qPlay + 58, res = sp + 60;
  // scene 5 cuts
  const wd = S5, hs = S5 + 45;
  const HF = 13.2, HR = 4.7; // house time-lapse
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONT }}>
      <FontFace />
      {/* ---------- pictures ---------- */}
      <Sequence from={0} durationInFrames={S2}><Hook /></Sequence>

      <Sequence from={S2} durationInFrames={S3 - S2}>
        <Screen>
        <Cut clip="extract.mp4" data={extract} from={0.85} rate={1.18} dur={150} />
        <PhotoLand />
        </Screen>
      </Sequence>

      <Sequence from={S3} durationInFrames={48}>
        <Screen>
        <Cut clip="extract.mp4" data={extract} from={8.2} dur={48} taps="none" />
        </Screen>
      </Sequence>
      <Sequence from={S3 + 48} durationInFrames={102}>
        <Screen>
        <Cut clip="flash.mp4" data={flash} from={2.2} dur={102} />
        </Screen>
      </Sequence>

      {/* quiz: hold the question for a beat, then the right answer */}
      <Sequence from={qHold} durationInFrames={30}>
        <Screen>
        <Cut clip="quiz.mp4" data={quiz} from={2.26} rate={0.01} dur={30} taps="none" />
        </Screen>
      </Sequence>
      <Sequence from={qPlay} durationInFrames={58}>
        <Screen>
        <Cut clip="quiz.mp4" data={quiz} from={2.27} dur={58} tapFilter={(t) => t.t < 3.5} />
        </Screen>
      </Sequence>
      <Sequence from={sp} durationInFrames={60}>
        <Screen>
        <Cut clip="spell.mp4" data={spell} from={2.3} rate={1.15} dur={60} />
        </Screen>
      </Sequence>
      <Sequence from={res} durationInFrames={S5 - res}>
        <Screen>
        <Cut clip="quiz.mp4" data={quiz} from={13.75} dur={S5 - res} taps="none" />
        <CoinRain />
        <CoinCounter to={50} />
        </Screen>
      </Sequence>

      {/* room: buy an outfit with coins, then decorate (time-lapse) */}
      <Sequence from={wd} durationInFrames={45}>
        <Screen>
        <Cut clip="wardrobe.mp4" data={wardrobe} from={0.9} rate={2.0} dur={45} />
        </Screen>
      </Sequence>
      <Sequence from={hs} durationInFrames={S6 - hs}>
        <Screen>
        <Cut clip="house.mp4" data={house} from={HF} rate={HR} dur={S6 - hs} />
        </Screen>
      </Sequence>

      {/* captions in the top band, timed with the narration */}
      <Sequence from={S2 + 6} durationInFrames={S3 - S2 - 6}><Caption text="*Snap it* — words found!" y={CAP_Y} /></Sequence>
      <Sequence from={S3 + 2} durationInFrames={S4 - S3 - 2}><Caption text="Words become *flashcards*" y={CAP_Y} /></Sequence>
      <Sequence from={S4 + 2} durationInFrames={S5 - S4 - 2}><Caption text="Quiz it. Spell it. *Earn coins!*" y={CAP_Y} /></Sequence>
      <Sequence from={S5 - 3} durationInFrames={S6 - S5 + 3}><Caption text="Spend coins. *Decorate the room!*" y={CAP_Y} /></Sequence>

      <Sequence from={S6} durationInFrames={120}><EndCard /></Sequence>

      {/* ---------- sound ---------- */}
      <Audio src={staticFile("audio/music.mp3")} volume={(f) => (f < 6 ? f / 6 : 1) * (f > S6 ? 0.42 : 0.24)} />
      <Sequence from={9}><Audio src={staticFile("audio/vo1.wav")} /></Sequence>
      <Sequence from={S2 + 6}><Audio src={staticFile("audio/vo2.wav")} /></Sequence>
      <Sequence from={S3 + 2}><Audio src={staticFile("audio/vo3.wav")} /></Sequence>
      <Sequence from={S4 + 2}><Audio src={staticFile("audio/vo4.wav")} /></Sequence>
      <Sequence from={S5 - 3}><Audio src={staticFile("audio/vo5.wav")} /></Sequence>
      <Sequence from={726}><Audio src={staticFile("audio/vo6.wav")} /></Sequence>
      {/* effects */}
      <Sequence from={90}><Audio src={staticFile("audio/shutter.wav")} volume={0.9} /></Sequence>
      {[0, 5, 10].map((d) => <Sequence key={d} from={S2 + at(4.06, 0.85, 1.18) + d}><Audio src={staticFile("audio/pop.wav")} volume={0.5} /></Sequence>)}
      <Sequence from={S2 + at(5.82, 0.85, 1.18)}><Audio src={staticFile("audio/pop.wav")} volume={0.5} /></Sequence>
      <Sequence from={S3 + 48 + at(2.47, 2.2)}><Audio src={staticFile("audio/word.wav")} volume={0.9} /></Sequence>
      <Sequence from={S3 + 48 + at(3.82, 2.2)}><Audio src={staticFile("audio/flip.wav")} volume={0.6} /></Sequence>
      <Sequence from={qPlay + at(2.31, 2.27) + 2}><Audio src={staticFile("audio/success.wav")} volume={0.55} /></Sequence>
      <Sequence from={sp + at(3.87, 2.3, 1.15) + 2}><Audio src={staticFile("audio/success.wav")} volume={0.55} /></Sequence>
      {[0, 8, 16, 24, 32].map((d) => <Sequence key={d} from={res + 4 + d}><Audio src={staticFile("audio/coin.wav")} volume={0.45} /></Sequence>)}
      <Sequence from={wd + at(2.02, 0.9, 2.0)}><Audio src={staticFile("audio/coin.wav")} volume={0.5} /></Sequence>
      {["p1", "p2", "p3", "p4", "p5"].map((k) => {
        const t = (house as any).marks[k] - 0.15;
        return <Sequence key={k} from={hs + at(t, HF, HR)}><Audio src={staticFile("audio/place.wav")} volume={0.8} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
