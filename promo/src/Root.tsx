import React from "react";
import { Composition } from "remotion";
import { FreeMonth, KoalaLoop, OneWord } from "./shorts";
import { Script30 } from "./script30";
import { Trial15, Trial30 } from "./trial";
import { Storyboard, storyboardMeta, SAMPLE } from "./storyboard";

const base = { width: 1080, height: 1920, fps: 30, durationInFrames: 450 };

export const Root: React.FC = () => (
  <>
    <Composition id="A-FreeMonth" component={FreeMonth} {...base} />
    <Composition id="B-OneWord" component={OneWord} {...base} />
    <Composition id="C-KoalaLoop" component={KoalaLoop} {...base} />
    <Composition id="Script30" component={Script30} {...base} durationInFrames={900} />
    <Composition id="Trial30" component={Trial30} {...base} durationInFrames={900} />
    <Composition id="Trial15" component={Trial15} {...base} durationInFrames={450} />
    {/* any script table, any ratio: rendered by .claude/skills/promo-video (props come from the .md table) */}
    <Composition id="Storyboard" component={Storyboard} {...base} defaultProps={SAMPLE} calculateMetadata={storyboardMeta} />
  </>
);
