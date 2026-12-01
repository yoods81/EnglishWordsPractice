// Three 15-second draft shorts. All text sits in the top ~1540px (Reels/Shorts UI covers the bottom and right edge).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop, C, Caption, Coin, CoinBurst, EndCard, Flash, FONT, FontFace, Headline, Koala, Phone, Scene, Sub, usePop } from "./kit";

// ---------- A. Free month offer ----------
export const FreeMonth: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <FontFace />
    <Scene from={0} dur={75}>
      <Backdrop />
      <Sub text="🎁 Summer holiday offer" top={150} size={50} color={C.orangeDark} />
      <Headline text="Try Premium [FREE] for 1 month" top={240} size={104} delay={4} />
      <Koala x={540} y={640} size={600} delay={8} wave />
      <Caption text="No card needed" top={1350} delay={18} emoji="✓" />
    </Scene>
    <Scene from={75} dur={140}>
      <Backdrop />
      <Headline text="Real Aussie [school words]" top={150} size={80} />
            <Phone clip="spelling.mp4" from={6.3} top={330} zoom={1.3} focus="50% 30%" />
      <Caption text="Listen. Type. Win a star ⭐" top={1450} delay={60} />
    </Scene>
    <Scene from={215} dur={120}>
      <Backdrop />
      <Headline text="Right answers = [coins]" top={150} size={84} />
      <Phone clip="wardrobe.mp4" from={7.5} rate={2.5} tilt={-2} zoom={1.15} focus="50% 0%" />
      <CoinBurst at={4} y={380} />
      <Caption text="Dress up their own 3D koala" top={1450} delay={30} emoji="🐨" />
    </Scene>
    <Scene from={335} dur={115}>
      <EndCard title="Premium free for 1 month" small="Until 31 Jan · koalastudymate.com" />
    </Scene>
    <Flash at={75} /><Flash at={215} /><Flash at={335} />
  </AbsoluteFill>
);

// ---------- B. "Can your child spell this?" ----------
const Blanks: React.FC<{ delay: number }> = ({ delay }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 820, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22 }}>
      {Array.from({ length: 6 }).map((_, i) => {
        const s = interpolate(f - delay - i * 3, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <div key={i} style={{ width: 110, height: 130, borderBottom: `12px solid ${C.mint}`, transform: `scaleX(${s})` }} />;
      })}
    </div>
  );
};
const QMark: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center", fontSize: 150, transform: `rotate(${Math.sin(f / 6) * 8}deg)` }}>🤔</div>;
};
export const OneWord: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <FontFace />
    <Scene from={0} dur={90}>
      <Backdrop />
      <Headline text="Can your child [spell] this?" top={180} size={100} />
      <div style={{ position: "absolute", top: 520, left: 110, right: 110, background: C.white, borderRadius: 36, padding: "40px 40px", textAlign: "center", boxShadow: "0 8px 0 #bfe8da" }}>
        <div style={{ fontSize: 40, color: "#5c6965", fontWeight: 600 }}>Hint 🔊</div>
        <div style={{ fontSize: 64, color: C.ink, fontWeight: 700, marginTop: 10 }}>“A person you like and trust.”</div>
      </div>
      <Blanks delay={20} />
      <QMark />
    </Scene>
    <Scene from={90} dur={170}>
      <Backdrop />
      <Headline text="Try one word — [no sign-up]" top={150} size={80} />
      <Phone clip="taste.mp4" from={4.2} zoom={1.2} focus="50% 45%" />
      <CoinBurst at={100} y={520} />
      <Caption text="Nice one! ✓  f-r-i-e-n-d" top={1450} delay={96} />
    </Scene>
    <Scene from={260} dur={85}>
      <Backdrop />
      <Headline text="[2,096] Australian English words" top={150} size={78} />
      <Phone clip="spelling.mp4" from={6.4} rate={1.4} tilt={2} zoom={1.3} focus="50% 30%" />
      <Caption text="Never the same word twice a day" top={1450} delay={20} />
    </Scene>
    <Scene from={345} dur={105}>
      <EndCard title="10 minutes a day" button="START FREE" />
    </Scene>
    <Flash at={90} /><Flash at={260} /><Flash at={345} />
  </AbsoluteFill>
);

// ---------- C. Learn → Earn → Dress up ----------
const Step: React.FC<{ n: number; label: string }> = ({ n, label }) => {
  const s = usePop(0, 11);
  return (
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26, alignItems: "center", transform: `scale(${s})` }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: C.orange, color: "#3b2500", fontSize: 76, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 0 ${C.orangeDark}` }}>{n}</div>
      <div style={{ fontSize: 104, fontWeight: 700, color: C.ink }}>{label}</div>
    </div>
  );
};
const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [10, 50], [0, 15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div style={{ position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", fontSize: 150, fontWeight: 700, color: C.orangeDark }}>
      +{v} <Coin size={120} style={{ marginLeft: 16, marginTop: -20 }} />
    </div>
  );
};
export const KoalaLoop: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <FontFace />
    <Scene from={0} dur={60}>
      <Backdrop />
      <Headline text="Homework they actually [want] to do" top={200} size={100} />
      <Koala x={540} y={700} size={560} delay={6} crown wave />
    </Scene>
    <Scene from={60} dur={120}>
      <Backdrop />
      <Step n={1} label="Learn" />
      <Phone clip="spelling.mp4" from={6.3} zoom={1.3} focus="50% 30%" />
      <Caption text="Spelling · Quiz · Typing · Times tables" top={1450} delay={30} />
    </Scene>
    <Scene from={180} dur={80}>
      <Backdrop />
      <Step n={2} label="Earn" />
      <Koala x={540} y={460} size={560} delay={2} wave />
      <CoinBurst at={8} y={720} n={18} />
      <CoinBurst at={30} y={680} n={12} />
      <Counter />
    </Scene>
    <Scene from={260} dur={100}>
      <Backdrop />
      <Step n={3} label="Dress up" />
      <Phone clip="wardrobe.mp4" from={7.5} rate={2.6} tilt={-2} zoom={1.15} focus="50% 0%" />
      <Caption text="Crowns, capes, sunnies & more" top={1450} delay={25} emoji="👑" />
    </Scene>
    <Scene from={360} dur={90}>
      <EndCard title="Learn. Earn. Dress up." />
    </Scene>
    <Flash at={60} /><Flash at={180} /><Flash at={260} /><Flash at={360} />
  </AbsoluteFill>
);
