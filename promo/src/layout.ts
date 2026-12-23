// Where the app screen and the caption go for each ratio ("mint band" layout).
// The app screen is always the whole 1080x1920 recording, scaled down, never cropped or zoomed.
// The caption box is always outside the app screen, so a caption can never cover a button, an input or a meaning.
export type Format = "9x16" | "4x5" | "16x9";
export type Rect = { x: number; y: number; w: number; h: number };
export type Layout = { width: number; height: number; app: Rect; scale: number; caption: Rect; capSize: number; capMin: number; wrap: boolean; ring: number };

const app = (x: number, y: number, scale: number): Rect => ({ x, y, w: 1080 * scale, h: 1920 * scale });

export const LAYOUTS: Record<Format, Layout> = {
  "9x16": { width: 1080, height: 1920, scale: 0.88, app: app(64.8, 215, 0.88), caption: { x: 40, y: 19, w: 1000, h: 170 }, capSize: 52, capMin: 44, wrap: false, ring: 1 },
  "4x5": { width: 1080, height: 1350, scale: 0.61, app: app(210.6, 154, 0.61), caption: { x: 40, y: 20, w: 1000, h: 122 }, capSize: 58, capMin: 46, wrap: false, ring: 1.3 },
  "16x9": { width: 1920, height: 1080, scale: 0.53, app: app(1210, 31.2, 0.53), caption: { x: 110, y: 170, w: 1000, h: 330 }, capSize: 116, capMin: 80, wrap: true, ring: 1.45 },
};
