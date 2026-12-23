// Full-screen cards (no app footage) for every ratio.
// 9:16 is the approved card from trial.tsx; 4:5 is the same card seen through a shorter window; 16:9 has its own side-by-side version.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FONT } from "./kit";
import type { Format } from "./layout";
import { BG, Holiday, INK, MINT, Offer, Pill, TrialEnd, usePop } from "./trial";

const Koala: React.FC<{ x: number; y: number; w: number; s?: number; sway?: number }> = ({ x, y, w, s = 1, sway = 0 }) => {
  const f = useCurrentFrame();
  return <Img src={staticFile("img/koala.webp")} style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${s}) rotate(${Math.sin(f / 7) * sway}deg)`, transformOrigin: "50% 100%" }} />;
};
const Right: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 760, width: 1080, top: 0, height: 1080, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", whiteSpace: "nowrap" }}>{children}</div>
);

const HolidayWide: React.FC = () => {
  const f = useCurrentFrame(); const t = usePop(4), k = usePop(10, 9);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #bfe9ff 0%, #e8f8ff 45%, #fff3d6 78%, #f7dca6 100%)", fontFamily: FONT, color: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", right: 110, top: 70, width: 200, height: 200, borderRadius: 100, background: "radial-gradient(circle at 40% 40%, #fff7c2 0%, #ffd23f 55%, #f5a623 100%)", boxShadow: "0 0 80px rgba(255,200,60,0.65)", transform: `scale(${1 + Math.sin(f / 9) * 0.04})` }} />
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: -80, right: -80, top: 850 + i * 60, height: 120, borderRadius: "50%", background: i ? "#7fd3e8" : "#a6e4f2", opacity: 0.8, transform: `translateX(${Math.sin((f + i * 30) / 14) * 30}px)` }} />
      ))}
      <Koala x={170} y={270} w={540} s={k} sway={3} />
      <Right>
        <div style={{ opacity: t, transform: `translateY(${(1 - t) * 40}px)` }}>
          <div style={{ fontSize: 128, fontWeight: 700, letterSpacing: -1 }}>Summer holidays?</div>
          <div style={{ fontSize: 100, fontWeight: 700, color: MINT, marginTop: 10 }}>Keep their words sharp</div>
        </div>
      </Right>
    </AbsoluteFill>
  );
};

const OfferWide: React.FC = () => {
  const a = usePop(2), b = usePop(10, 10), c = usePop(18), d = usePop(24);
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, color: INK }}>
      <Koala x={190} y={250} w={520} s={a} />
      <Right>
        <div style={{ fontSize: 120, fontWeight: 700, opacity: a }}>Try Premium</div>
        <div style={{ margin: "26px 0 52px", transform: `scale(${b})` }}><Pill size={112}>FREE for 1 month</Pill></div>
        <div style={{ fontSize: 88, fontWeight: 700, color: MINT, opacity: c }}>No card needed</div>
        <div style={{ fontSize: 68, fontWeight: 600, color: "#5c6965", marginTop: 12, opacity: d }}>Start by 31 Jan</div>
      </Right>
    </AbsoluteFill>
  );
};

const EndWide: React.FC = () => (
  <AbsoluteFill style={{ background: BG, fontFamily: FONT, color: INK }}>
    <Koala x={190} y={250} w={520} />
    <Right>
      <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -1 }}>Koala Study Mate</div>
      <div style={{ margin: "30px 0 52px" }}><Pill size={76} pad={48}>Premium FREE for 1 month</Pill></div>
      <div style={{ fontSize: 78, fontWeight: 700, color: MINT }}>No card needed</div>
      <div style={{ fontSize: 68, fontWeight: 700, marginTop: 10 }}>Start by 31 Jan</div>
      <div style={{ fontSize: 68, fontWeight: 600, marginTop: 18 }}>koalastudymate.com</div>
    </Right>
  </AbsoluteFill>
);

// `cut` = how many pixels of the 1920-tall card are hidden above the 4:5 window (the card's content must stay inside);
// `short` = a slightly smaller version for 4:5 when it does not.
// To add a card: add it here and to CARDS in .claude/skills/promo-video/scripts/storyboard.mjs.
const CARDS: Record<string, { tall: React.FC; short?: React.FC; wide: React.FC; cut: number }> = {
  holiday: { tall: Holiday, short: () => <Holiday koala={430} />, wide: HolidayWide, cut: 140 },
  offer: { tall: Offer, wide: OfferWide, cut: 92 },
  end: { tall: TrialEnd, wide: EndWide, cut: 110 },
};

export const Card: React.FC<{ name: string; format: Format }> = ({ name, format }) => {
  const c = CARDS[name]; if (!c) throw new Error(`Unknown card "${name}"`);
  if (format === "16x9") return <c.wide />;
  if (format === "9x16") return <c.tall />;
  const Short = c.short || c.tall;
  return <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: -c.cut, width: 1080, height: 1920 }}><Short /></div></AbsoluteFill>;
};
