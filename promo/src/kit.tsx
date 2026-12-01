// Shared building blocks for Koala Study Mate promo shorts (1080x1920, 30fps).
import React from "react";
import {
  AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing,
} from "remotion";

export const FPS = 30;
export const C = {
  bg: "#eaf7f2", bg2: "#d4f1e6", mint: "#02c39a", mintDark: "#0b6b57", ink: "#16312b",
  orange: "#f5a623", orangeDark: "#d98a0b", cream: "#fff8ea", white: "#ffffff",
};

// Fonts are bundled locally (no Google Fonts at render time).
export const FontFace: React.FC = () => (
  <style>{`
    @font-face { font-family: "Fredoka"; font-weight: 600; src: url(${staticFile("fonts/fredoka-latin-600-normal.woff2")}) format("woff2"); }
    @font-face { font-family: "Fredoka"; font-weight: 700; src: url(${staticFile("fonts/fredoka-latin-700-normal.woff2")}) format("woff2"); }
  `}</style>
);
export const FONT = `"Fredoka", "Noto Sans KR", "Apple SD Gothic Neo", sans-serif`;

// Soft mint background with floating letter tiles (echoes the app's spelling screen).
export const Backdrop: React.FC<{ tint?: string }> = ({ tint = C.bg }) => {
  const f = useCurrentFrame();
  const tiles = [
    { ch: "A", x: 80, y: 260, r: -12, c: "#f7c873" }, { ch: "B", x: 900, y: 420, r: 10, c: "#9fd8f5" },
    { ch: "C", x: 120, y: 1350, r: 8, c: "#f5a8b8" }, { ch: "K", x: 920, y: 1500, r: -8, c: "#a6e8d2" },
    { ch: "Z", x: 60, y: 820, r: 14, c: "#c9b6f2" }, { ch: "S", x: 960, y: 980, r: -14, c: "#f7c873" },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 0%, ${C.white} 0%, ${tint} 55%, ${C.bg2} 100%)` }}>
      {tiles.map((t, i) => (
        <div key={i} style={{
          position: "absolute", left: t.x, top: t.y + Math.sin((f + i * 20) / 28) * 14, width: 96, height: 96,
          borderRadius: 22, background: t.c, opacity: 0.35, transform: `rotate(${t.r}deg)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT, fontWeight: 700, fontSize: 60, color: C.white,
        }}>{t.ch}</div>
      ))}
    </AbsoluteFill>
  );
};

// Pop-in helper.
export const usePop = (delay = 0, damping = 12) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.7 } });
};

// Big headline (safe zone: top ~ 140-520px). Words can be highlighted with [brackets].
export const Headline: React.FC<{ text: string; top?: number; size?: number; delay?: number; color?: string; hl?: string }> = ({
  text, top = 170, size = 92, delay = 0, color = C.ink, hl = C.mint,
}) => {
  const s = usePop(delay);
  const parts = text.split(/(\[[^\]]+\])/);
  return (
    <div style={{
      position: "absolute", top, left: 70, right: 70, textAlign: "center", fontFamily: FONT, fontWeight: 700,
      fontSize: size, lineHeight: 1.12, color, transform: `translateY(${(1 - s) * 40}px) scale(${0.9 + s * 0.1})`, opacity: s,
      letterSpacing: -1,
    }}>
      {parts.map((p, i) => p.startsWith("[") ? <span key={i} style={{ color: hl }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}
    </div>
  );
};

export const Sub: React.FC<{ text: string; top: number; delay?: number; size?: number; color?: string }> = ({ text, top, delay = 0, size = 46, color = "#3d5a53" }) => {
  const s = usePop(delay, 16);
  return (
    <div style={{ position: "absolute", top, left: 90, right: 90, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: size, color, opacity: s, transform: `translateY(${(1 - s) * 24}px)` }}>{text}</div>
  );
};

// Phone frame playing a recorded clip. clip: file in public/clips, from/to in seconds of the source, rate = speed.
export const Phone: React.FC<{ clip: string; from: number; rate?: number; top?: number; scale?: number; delay?: number; tilt?: number; zoom?: number; focus?: string }> = ({
  clip, from, rate = 1, top = 330, scale = 0.7, delay = 0, tilt = 0, zoom = 1, focus = "50% 40%",
}) => {
  const s = usePop(delay, 14);
  const W = 780 * scale, H = 1688 * scale, pad = 18 * scale * 1.6;
  return (
    <div style={{
      position: "absolute", left: (1080 - W) / 2 - pad, top, width: W + pad * 2, height: H + pad * 2,
      borderRadius: 70 * scale * 1.4, background: "#1d2b28", padding: pad, boxShadow: "0 40px 80px rgba(11,107,87,0.28), 0 8px 0 #0e1a18",
      transform: `translateY(${(1 - s) * 260}px) rotate(${tilt * s}deg)`, opacity: Math.min(1, s * 1.5),
    }}>
      <div style={{ width: W, height: H, borderRadius: 52 * scale * 1.4, overflow: "hidden", background: C.white }}>
        <OffthreadVideo src={staticFile(`clips/${clip}`)} startFrom={Math.round(from * FPS)} playbackRate={rate} muted
          style={{ width: W, height: H, objectFit: "cover", transform: `scale(${zoom})`, transformOrigin: focus }} />
      </div>
    </div>
  );
};

// Caption bar under/over the phone (kept above the bottom ~380px where Reels/Shorts UI sits).
export const Caption: React.FC<{ text: string; top?: number; delay?: number; emoji?: string }> = ({ text, top = 1440, delay = 0, emoji }) => {
  const s = usePop(delay, 13);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: s, transform: `scale(${0.85 + s * 0.15})` }}>
      <div style={{
        background: C.mintDark, color: C.white, fontFamily: FONT, fontWeight: 700, fontSize: 54, padding: "22px 40px",
        borderRadius: 28, boxShadow: "0 8px 0 #07473a", maxWidth: 900, textAlign: "center", lineHeight: 1.15,
      }}>{emoji ? <span style={{ marginRight: 14 }}>{emoji}</span> : null}{text}</div>
    </div>
  );
};

export const Koala: React.FC<{ x: number; y: number; size: number; delay?: number; crown?: boolean; wave?: boolean }> = ({ x, y, size, delay = 0, crown, wave }) => {
  const f = useCurrentFrame(); const s = usePop(delay, 9);
  const bob = wave ? Math.sin(f / 7) * 4 : 0;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y, width: size, transform: `scale(${s}) rotate(${bob}deg)`, transformOrigin: "50% 100%" }}>
      <Img src={staticFile("img/koala.webp")} style={{ width: size }} />
      {crown ? <Img src={staticFile("img/crown.webp")} style={{ position: "absolute", width: size * 0.42, left: size * 0.29, top: -size * 0.08 }} /> : null}
    </div>
  );
};

// Coins bursting upward (reward moment).
export const Coin: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <div style={{ display: "inline-block", width: size, height: size, borderRadius: size / 2, verticalAlign: "middle",
    background: "radial-gradient(circle at 35% 30%, #fff3b0 0%, #ffd23f 40%, #e2a000 100%)", border: `${Math.max(3, size / 14)}px solid #c98a00`,
    boxShadow: `0 ${size / 16}px 0 #a06d00`, boxSizing: "border-box", ...style }} />
);

export const CoinBurst: React.FC<{ at: number; x?: number; y?: number; n?: number }> = ({ at, x = 540, y = 1000, n = 10 }) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 50) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.3; const d = interpolate(f, [0, 30], [0, 260 + (i % 3) * 70], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        const g = f * f * 0.18; const o = interpolate(f, [30, 50], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <div key={i} style={{
          position: "absolute", left: x + Math.cos(a) * d * 1.5 - 28, top: y + Math.sin(a) * d * 0.6 - 28 + g - 120, width: 56, height: 56, borderRadius: 28,
          background: "radial-gradient(circle at 35% 30%, #fff3b0 0%, #ffd23f 40%, #e2a000 100%)", border: "5px solid #c98a00", opacity: o,
          boxShadow: "0 4px 0 #a06d00",
        }} />;
      })}
    </>
  );
};

// End card: START FREE button + site + safety ticks. Text kept above y≈1540.
export const EndCard: React.FC<{ title: string; button?: string; small?: string; ticks?: string[] }> = ({
  title, button = "START FREE", small = "koalastudymate.com", ticks = ["No card needed", "No ads", "No chat"],
}) => {
  const f = useCurrentFrame();
  const btn = usePop(14, 10); const pulse = 1 + Math.sin(f / 5) * 0.03;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Koala x={540} y={300} size={430} delay={0} wave />
      <Headline text={title} top={880} size={title.length > 20 ? 76 : 86} delay={6} />
      <div style={{ position: "absolute", top: 1120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{
          transform: `scale(${btn * pulse})`, background: `linear-gradient(180deg, #ffbd3a 0%, ${C.orange} 100%)`, color: "#3b2500",
          fontFamily: FONT, fontWeight: 700, fontSize: 84, padding: "30px 90px", borderRadius: 40, boxShadow: `0 12px 0 ${C.orangeDark}, 0 24px 40px rgba(217,138,11,0.35)`, letterSpacing: 2,
        }}>{button}</div>
      </div>
      <Sub text={ticks.map((t) => "✓ " + t).join("   ")} top={1330} delay={22} size={40} color={C.mintDark} />
      <Sub text={small} top={1410} delay={28} size={50} color={C.ink} />
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{ from: number; dur: number; children: React.ReactNode }> = ({ from, dur, children }) => (
  <Sequence from={from} durationInFrames={dur}>{children}</Sequence>
);

// Quick white flash between scenes.
export const Flash: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 8) return null;
  return <AbsoluteFill style={{ background: C.white, opacity: interpolate(f, [0, 8], [0.8, 0]) }} />;
};
