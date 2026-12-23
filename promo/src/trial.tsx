// 1-month free trial promos (offer runs to 31 Jan 2027): Trial30 (summer-holiday hook) and Trial15 (offer first).
// Reuses the recorded clips and the mint-band layout from script30.tsx.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { FONT, FontFace } from "./kit";
import { Caption, CAP_Y, CoinCounter, CoinRain, Cut, Screen, at } from "./script30";
import extract from "./data/extract.json";
import flash from "./data/flash.json";
import quiz from "./data/quiz.json";
import spell from "./data/spell.json";
import wardrobe from "./data/wardrobe.json";
import house from "./data/house.json";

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

const VO: React.FC<{ id: string; from: number }> = ({ id, from }) => <Sequence from={from}><Audio src={staticFile(`audio/trial/${id}.wav`)} /></Sequence>;
const Sfx: React.FC<{ s: string; from: number; v?: number }> = ({ s, from, v = 0.5 }) => <Sequence from={from}><Audio src={staticFile(`audio/${s}.wav`)} volume={v} /></Sequence>;
export const Music: React.FC<{ end: number; loud: number }> = ({ end, loud }) => (
  <Audio src={staticFile("audio/music.mp3")} volume={(f) => (f < 6 ? f / 6 : 1) * (f > loud ? 0.42 : 0.24) * interpolate(f, [end - 30, end - 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
);
// furniture-placing sounds for a house cut starting at `start` (source HF, speed HR)
const PlaceSfx: React.FC<{ start: number; HF: number; HR: number }> = ({ start, HF, HR }) => (
  <>{["p1", "p2", "p3", "p4", "p5"].map((k) => <Sfx key={k} s="place" v={0.8} from={start + at((house as any).marks[k] - 0.15, HF, HR)} />)}</>
);

// ---------- 30 s: summer holidays ----------
export const Trial30: React.FC = () => {
  const S2 = 90, S3 = 222, S4 = 360, S5 = 510, S6 = 660, S7 = 780;
  const fl = S4, qh = S4 + 77, qp = qh + 15, sp = S5, res = S5 + 60, wd = S6, hs = S6 + 45;
  const HF = 12.9, HR = 6.0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONT }}>
      <FontFace />
      <Sequence from={0} durationInFrames={S2}><Holiday /></Sequence>
      <Sequence from={S2} durationInFrames={S3 - S2}><Offer /></Sequence>
      <Sequence from={S3} durationInFrames={S4 - S3}><Screen><Cut clip="extract.mp4" data={extract} from={0.85} rate={1.25} dur={S4 - S3} /></Screen></Sequence>
      <Sequence from={fl} durationInFrames={77}><Screen><Cut clip="flash.mp4" data={flash} from={2.2} dur={77} /></Screen></Sequence>
      <Sequence from={qh} durationInFrames={15}><Screen><Cut clip="quiz.mp4" data={quiz} from={2.26} rate={0.01} dur={15} taps="none" /></Screen></Sequence>
      <Sequence from={qp} durationInFrames={S5 - qp}><Screen><Cut clip="quiz.mp4" data={quiz} from={2.27} dur={S5 - qp} tapFilter={(t) => t.t < 3.5} /></Screen></Sequence>
      <Sequence from={sp} durationInFrames={60}><Screen><Cut clip="spell.mp4" data={spell} from={2.3} rate={1.15} dur={60} /></Screen></Sequence>
      <Sequence from={res} durationInFrames={S6 - res}><Screen><Cut clip="quiz.mp4" data={quiz} from={13.75} dur={S6 - res} taps="none" /><CoinRain /><CoinCounter to={50} /></Screen></Sequence>
      <Sequence from={wd} durationInFrames={45}><Screen><Cut clip="wardrobe.mp4" data={wardrobe} from={0.9} rate={2.0} dur={45} /></Screen></Sequence>
      <Sequence from={hs} durationInFrames={S7 - hs}><Screen><Cut clip="house.mp4" data={house} from={HF} rate={HR} dur={S7 - hs} /></Screen></Sequence>
      <Sequence from={S7} durationInFrames={120}><TrialEnd /></Sequence>

      <Sequence from={S3 + 6} durationInFrames={S4 - S3 - 6}><Caption text="*Snap* any word list" y={CAP_Y} /></Sequence>
      <Sequence from={S4 + 4} durationInFrames={S5 - S4 - 4}><Caption text="Flashcards & *quizzes*" y={CAP_Y} /></Sequence>
      <Sequence from={S5 + 2} durationInFrames={S6 - S5 - 2}><Caption text="Learn it. *Earn coins!*" y={CAP_Y} /></Sequence>
      <Sequence from={S6} durationInFrames={S7 - S6}><Caption text="Spend coins. *Decorate the room!*" y={CAP_Y} /></Sequence>

      <Music end={900} loud={S7} />
      <VO id="tr1" from={8} /><VO id="tr2" from={S2 + 4} /><VO id="tr3" from={S3 + 6} /><VO id="tr4" from={S4 + 4} />
      <VO id="tr5" from={S5 + 50} /><VO id="tr6" from={S7 + 10} />
      {[0, 5, 10].map((d) => <Sfx key={d} s="pop" from={S3 + at(4.06, 0.85, 1.25) + d} />)}
      <Sfx s="flip" v={0.6} from={fl + at(3.82, 2.2)} />
      <Sfx s="success" v={0.55} from={qp + at(2.31, 2.27) + 2} />
      <Sfx s="success" v={0.55} from={sp + at(3.87, 2.3, 1.15) + 2} />
      {[0, 8, 16, 24, 32].map((d) => <Sfx key={d} s="coin" v={0.45} from={res + 4 + d} />)}
      <Sfx s="coin" from={wd + at(2.02, 0.9, 2.0)} />
      <PlaceSfx start={hs} HF={HF} HR={HR} />
    </AbsoluteFill>
  );
};

// ---------- 15 s: offer first ----------
export const Trial15: React.FC = () => {
  const S2 = 60, S3 = 150, S4 = 300, S5 = 360;
  const qp = S3, res = S3 + 58, HF = 12.9, HR = 7.5;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONT }}>
      <FontFace />
      <Sequence from={0} durationInFrames={S2}><Offer /></Sequence>
      <Sequence from={S2} durationInFrames={S3 - S2}><Screen><Cut clip="extract.mp4" data={extract} from={0.85} rate={1.8} dur={S3 - S2} /></Screen></Sequence>
      <Sequence from={qp} durationInFrames={58}><Screen><Cut clip="quiz.mp4" data={quiz} from={2.27} dur={58} tapFilter={(t) => t.t < 3.5} /></Screen></Sequence>
      <Sequence from={res} durationInFrames={S4 - res}><Screen><Cut clip="quiz.mp4" data={quiz} from={13.75} dur={S4 - res} taps="none" /><CoinRain /><CoinCounter to={50} /></Screen></Sequence>
      <Sequence from={S4} durationInFrames={S5 - S4}><Screen><Cut clip="house.mp4" data={house} from={HF} rate={HR} dur={S5 - S4} /></Screen></Sequence>
      <Sequence from={S5} durationInFrames={90}><TrialEnd /></Sequence>

      <Sequence from={S2 + 4} durationInFrames={S3 - S2 - 4}><Caption text="*Snap* their word list" y={CAP_Y} /></Sequence>
      <Sequence from={S3} durationInFrames={S4 - S3}><Caption text="Quiz it. *Earn coins!*" y={CAP_Y} /></Sequence>
      <Sequence from={S4} durationInFrames={S5 - S4}><Caption text="*Decorate* the room" y={CAP_Y} /></Sequence>

      <Music end={450} loud={S5} />
      <VO id="bf1" from={4} /><VO id="bf2" from={S2 + 10} /><VO id="tr6" from={S5 + 8} />
      {[0, 5, 10].map((d) => <Sfx key={d} s="pop" from={S2 + at(4.06, 0.85, 1.8) + d} />)}
      <Sfx s="success" v={0.55} from={qp + at(2.31, 2.27) + 2} />
      {[0, 8, 16, 24, 32].map((d) => <Sfx key={d} s="coin" v={0.45} from={res + 4 + d} />)}
      <PlaceSfx start={S4} HF={HF} HR={HR} />
    </AbsoluteFill>
  );
};
