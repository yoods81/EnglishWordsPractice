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

// Back to school (Term 1, 2027). Hook A: yellow to mint, a notebook and a pencil, the koala bounces in.
const SCHOOL_BG = "linear-gradient(180deg, #fff3c4 0%, #f3f8d8 45%, #cdefe2 100%)";
const Notebook: React.FC<{ x: number; y: number; w: number; s: number; r: number }> = ({ x, y, w, s, r }) => (
  <svg viewBox="0 0 200 240" style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${s}) rotate(${r}deg)`, filter: "drop-shadow(0 12px 14px rgba(11,107,87,0.28))" }}>
    <rect x="18" y="8" width="174" height="224" rx="16" fill="#0b7a62" />
    <rect x="30" y="16" width="156" height="208" rx="10" fill="#fffdf4" />
    {[62, 92, 122, 152, 182].map((l) => <line key={l} x1="62" x2="172" y1={l} y2={l} stroke="#bfe3d7" strokeWidth="5" strokeLinecap="round" />)}
    <line x1="52" x2="52" y1="16" y2="224" stroke="#f7a58c" strokeWidth="3" />
    {[40, 80, 120, 160, 200].map((h) => <g key={h}><circle cx="38" cy={h} r="6" fill="#d4e8e0" /><rect x="4" y={h - 5} width="36" height="10" rx="5" fill="#f5a623" /></g>)}
  </svg>
);
const Pencil: React.FC<{ x: number; y: number; w: number; s: number; r: number }> = ({ x, y, w, s, r }) => (
  <svg viewBox="0 0 60 300" style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${s}) rotate(${r}deg)`, filter: "drop-shadow(0 10px 12px rgba(120,80,0,0.28))" }}>
    <rect x="8" y="6" width="44" height="40" rx="12" fill="#f58f7c" /><rect x="8" y="36" width="44" height="22" fill="#c9d6d1" />
    <rect x="8" y="58" width="44" height="172" fill="#ffc73a" /><rect x="8" y="58" width="13" height="172" fill="#ffdc7d" /><rect x="39" y="58" width="13" height="172" fill="#eda51c" />
    <path d="M8 230 L52 230 L30 292 Z" fill="#f8dfb4" /><path d="M22.5 271 L37.5 271 L30 292 Z" fill="#16312b" />
  </svg>
);
const School: React.FC<{ koala?: number }> = ({ koala = 520 }) => {
  const f = useCurrentFrame(); const t = usePop(2), n = usePop(6, 10), k = usePop(9, 7);
  return (
    <AbsoluteFill style={{ background: SCHOOL_BG, fontFamily: FONT, color: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 400, width: "100%", textAlign: "center", opacity: t, transform: `translateY(${(1 - t) * 40}px)`, whiteSpace: "nowrap" }}>
        <div style={{ fontSize: 108, fontWeight: 700, letterSpacing: -1 }}>New school year?</div>
        <div style={{ fontSize: 74, fontWeight: 700, color: MINT, marginTop: 14 }}>Start strong with their words</div>
      </div>
      <Notebook x={60} y={960} w={270} s={n} r={-10 + Math.sin(f / 11) * 2} />
      <Pencil x={850} y={890} w={92} s={n} r={18 + Math.sin(f / 9) * 3} />
      <Koala x={(1080 - koala) / 2} y={760 + (1 - k) * 160} w={koala} s={k} sway={3} />
    </AbsoluteFill>
  );
};
const SchoolWide: React.FC = () => {
  const f = useCurrentFrame(); const t = usePop(2), n = usePop(6, 10), k = usePop(9, 7);
  return (
    <AbsoluteFill style={{ background: SCHOOL_BG, fontFamily: FONT, color: INK, overflow: "hidden" }}>
      <Notebook x={50} y={630} w={210} s={n} r={-10 + Math.sin(f / 11) * 2} />
      <Pencil x={620} y={590} w={72} s={n} r={18 + Math.sin(f / 9) * 3} />
      <Koala x={175} y={270 + (1 - k) * 160} w={480} s={k} sway={3} />
      <Right>
        <div style={{ opacity: t, transform: `translateY(${(1 - t) * 40}px)` }}>
          <div style={{ fontSize: 128, fontWeight: 700, letterSpacing: -1 }}>New school year?</div>
          <div style={{ fontSize: 74, fontWeight: 700, color: MINT, marginTop: 14 }}>Start strong with their words</div>
        </div>
      </Right>
    </AbsoluteFill>
  );
};
// Hook C: big words and the koala only, everything on screen within 0.3 s (9 frames).
const useQuick = () => { const f = useCurrentFrame(); const x = Math.min(1, (f + 3) / 9); return 1 - (1 - x) ** 3; };
const Term1: React.FC = () => {
  const f = useCurrentFrame(); const q = useQuick();
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", top: 370, width: "100%", textAlign: "center", opacity: q, transform: `scale(${0.8 + 0.2 * q})`, fontSize: 164, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, whiteSpace: "nowrap" }}>
        <div>Start Term 1</div><div><span style={{ color: MINT }}>ahead</span> 🐨</div>
      </div>
      <Koala x={300} y={840} w={480} s={0.8 + 0.2 * q} sway={f > 9 ? 3 : 0} />
    </AbsoluteFill>
  );
};
const Term1Wide: React.FC = () => {
  const f = useCurrentFrame(); const q = useQuick();
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, color: INK }}>
      <Koala x={190} y={250} w={520} s={0.8 + 0.2 * q} sway={f > 9 ? 3 : 0} />
      <Right><div style={{ opacity: q, transform: `scale(${0.8 + 0.2 * q})`, fontSize: 176, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }}><div>Start Term 1</div><div><span style={{ color: MINT }}>ahead</span> 🐨</div></div></Right>
    </AbsoluteFill>
  );
};

// `cut` = how many pixels of the 1920-tall card are hidden above the 4:5 window (the card's content must stay inside);
// `short` = a slightly smaller version for 4:5 when it does not.
// To add a card: add it here and to CARDS in .claude/skills/promo-video/scripts/storyboard.mjs.
const CARDS: Record<string, { tall: React.FC; short?: React.FC; wide: React.FC; cut: number }> = {
  holiday: { tall: Holiday, short: () => <Holiday koala={430} />, wide: HolidayWide, cut: 140 },
  offer: { tall: Offer, wide: OfferWide, cut: 92 },
  school: { tall: School, short: () => <School koala={440} />, wide: SchoolWide, cut: 260 },
  term1: { tall: Term1, wide: Term1Wide, cut: 260 },
  end: { tall: TrialEnd, wide: EndWide, cut: 110 },
};

export const Card: React.FC<{ name: string; format: Format }> = ({ name, format }) => {
  const c = CARDS[name]; if (!c) throw new Error(`Unknown card "${name}"`);
  if (format === "16x9") return <c.wide />;
  if (format === "9x16") return <c.tall />;
  const Short = c.short || c.tall;
  return <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: -c.cut, width: 1080, height: 1920 }}><Short /></div></AbsoluteFill>;
};
