import React from "react";
import { Composition } from "remotion";
import { FreeMonth, KoalaLoop, OneWord } from "./shorts";

const base = { width: 1080, height: 1920, fps: 30, durationInFrames: 450 };

export const Root: React.FC = () => (
  <>
    <Composition id="A-FreeMonth" component={FreeMonth} {...base} />
    <Composition id="B-OneWord" component={OneWord} {...base} />
    <Composition id="C-KoalaLoop" component={KoalaLoop} {...base} />
  </>
);
