// Cards and music of the 1-month free trial promos (offer runs to 31 Jan 2027).
// The videos themselves are the script tables promo/storyboards/trial*.md, drawn by storyboard.tsx.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, FontFace } from "./kit";

export const BG = "radial-gradient(120% 80% at 50% 0%, #ffffff 0%, #eaf7f2 55%, #d4f1e6 100%)";
export const INK = "#16312b", MINT = "#0b7a62";

export const usePop = (delay = 0, damping = 12) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.7 } });
};

export const Pill: React.FC<{ children: React.ReactNode; size?: number; pad?: number }> = ({ children, size = 84, pad = 60 }) => (
  <div style={{ background: "linear-gradient(180deg, #ffbd3a 0%, #f5a623 100%)", color: "#3b2500", fontSize: size, fontWeight: 700, padding: `18px ${pad}px`, borderRadius: 36, boxShadow: "0 10px 0 #d98a0b", whiteSpace: "nowrap" }}>{children}</div>
);

// Summer-holiday hook: a sunny backdrop, the koala and the headline.
export const Holiday: React.FC<{ koala?: number }> = ({ koala = 520 }) => {
  const f = useCurrentFrame();
  const t = usePop(4), k = usePop(10, 9);
  const sun = 1 + Math.sin(f / 9) * 0.04;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #bfe9ff 0%, #e8f8ff 45%, #fff3d6 72%, #f7dca6 100%)", fontFamily: FONT, alignItems: "center" }}>
      <div style={{ position: "absolute", right: 90, top: 150, width: 230, height: 230, borderRadius: 115, background: "radial-gradient(circle at 40% 40%, #fff7c2 0%, #ffd23f 55%, #f5a623 100%)", boxShadow: "0 0 80px rgba(255,200,60,0.65)", transform: `scale(${sun})` }} />
      {/* gentle waves */}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: -60, right: -60, top: 1360 + i * 70, height: 120, borderRadius: "50%", background: i ? "#7fd3e8" : "#a6e4f2", opacity: 0.8, transform: `translateX(${Math.sin((f + i * 30) / 14) * 30}px)` }} />
      ))}
      <div style={{ position: "absolute", top: 470, textAlign: "center", opacity: t, transform: `translateY(${(1 - t) * 40}px)` }}>
        <div style={{ fontSize: 104, fontWeight: 700, color: INK, letterSpacing: -1 }}>Summer holidays?</div>
        <div style={{ fontSize: 84, fontWeight: 700, color: MINT, marginTop: 14 }}>Keep their words sharp</div>
      </div>
      <Img src={staticFile("img/koala.webp")} style={{ position: "absolute", top: 820, width: koala, transform: `scale(${k}) rotate(${Math.sin(f / 7) * 3}deg)`, transformOrigin: "50% 100%" }} />
    </AbsoluteFill>
  );
};

// The offer card (scene 2 of Trial30, scene 1 of Trial15).
export const Offer: React.FC = () => {
  const a = usePop(2), b = usePop(10, 10), c = usePop(18), d = usePop(24);
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, alignItems: "center", color: INK }}>
      <Img src={staticFile("img/koala.webp")} style={{ position: "absolute", top: 250, width: 360, transform: `scale(${a})` }} />
      <div style={{ position: "absolute", top: 760, fontSize: 92, fontWeight: 700, opacity: a }}>Try Premium</div>
      <div style={{ position: "absolute", top: 900, transform: `scale(${b})` }}><Pill size={96}>FREE for 1 month</Pill></div>
      <div style={{ position: "absolute", top: 1110, fontSize: 72, fontWeight: 700, color: MINT, opacity: c }}>No card needed</div>
      <div style={{ position: "absolute", top: 1215, fontSize: 56, fontWeight: 600, color: "#5c6965", opacity: d }}>Start by 31 Jan</div>
    </AbsoluteFill>
  );
};

export const TrialEnd: React.FC = () => (
  <AbsoluteFill style={{ background: BG, fontFamily: FONT, color: INK, alignItems: "center" }}>
    <Img src={staticFile("img/koala.webp")} style={{ position: "absolute", top: 230, width: 360 }} />
    <div style={{ position: "absolute", top: 740, fontSize: 104, fontWeight: 700, letterSpacing: -1 }}>Koala Study Mate</div>
    <div style={{ position: "absolute", top: 890 }}><Pill size={64} pad={44}>Premium FREE for 1 month</Pill></div>
    <div style={{ position: "absolute", top: 1060, fontSize: 66, fontWeight: 700, color: MINT }}>No card needed</div>
    <div style={{ position: "absolute", top: 1160, fontSize: 60, fontWeight: 700 }}>Start by 31 Jan</div>
    <div style={{ position: "absolute", top: 1265, fontSize: 60, fontWeight: 600 }}>koalastudymate.com</div>
  </AbsoluteFill>
);

export const Music: React.FC<{ end: number; loud: number }> = ({ end, loud }) => (
  <Audio src={staticFile("audio/music.mp3")} volume={(f) => (f < 6 ? f / 6 : 1) * (f > loud ? 0.42 : 0.24) * interpolate(f, [end - 30, end - 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
);
