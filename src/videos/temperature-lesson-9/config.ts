import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: jetBrainsMono } = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const TEMP_DISPLAY = `${spaceGrotesk}, sans-serif`;
export const TEMP_MONO = `${jetBrainsMono}, monospace`;

export const TEMP_FPS = 30;
export const TEMP_WIDTH = 1080;
export const TEMP_HEIGHT = 1920;
export const TEMP_LEAD_SEC = 0.2;
export const TEMP_TAIL_SEC = 0.3;
export const TEMP_TRANSITION_FRAMES = 12;

// Strict Facebook Reels 9:16 (1080x1920) safe zone to guarantee zero cropping or UI overlap
export const TEMP_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const temperatureLesson9Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});

export type TemperatureLesson9Props = z.infer<typeof temperatureLesson9Schema>;

export const TEMPERATURE_LESSON_9_DEFAULT_PROPS: TemperatureLesson9Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
};

// Dark Navy + Neon Blue (Low Temp) + Neon Orange (High Temp) Cinematic 3D Palette
export const TEMP_C = {
  bg: "#020617",
  bgDeep: "#040B20",
  navy: "#071433",
  navyCard: "rgba(6, 15, 38, 0.88)",
  navyGlass: "rgba(9, 21, 52, 0.74)",

  // Low Temperature — Neon Blue / Cyan
  blue: "#00D4FF",
  blueBright: "#67E8F9",
  blueDeep: "#2563EB",
  blueGlow: "rgba(0, 212, 255, 0.38)",

  // High Temperature — Neon Orange / Amber
  orange: "#FF7A18",
  orangeBright: "#FDBA74",
  orangeDeep: "#EA580C",
  orangeGlow: "rgba(255, 122, 24, 0.42)",

  // Neutral / HUD
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#7C93B8",
  borderSubtle: "rgba(148, 163, 184, 0.18)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 9 (Temperature)";

export type TempSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7";

export type TempSceneMeta = {
  readonly id: TempSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + TEMP_LEAD_SEC + TEMP_TAIL_SEC) * TEMP_FPS);

export const TEMP_SCENES: readonly TempSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · Central AI Processor",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 13.77,
    sceneFrames: toFrames(13.77), // 429
  },
  {
    id: "scene2",
    number: 2,
    title: "Definition · Probability Randomness",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 17.02,
    sceneFrames: toFrames(17.02), // 526
  },
  {
    id: "scene3",
    number: 3,
    title: "Low Temp · Left Blue Panel",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 14.9,
    sceneFrames: toFrames(14.9), // 462
  },
  {
    id: "scene4",
    number: 4,
    title: "High Temp · Right Orange Panel",
    audioFile: `${AUDIO_BASE}/scene_04_engaging_scene_4.wav`,
    voiceSec: 14.27,
    sceneFrames: toFrames(14.27), // 444
  },
  {
    id: "scene5",
    number: 5,
    title: "Comparison · Dual Panels",
    audioFile: `${AUDIO_BASE}/scene_05_educational_scene_5.wav`,
    voiceSec: 11.53,
    sceneFrames: toFrames(11.53), // 361
  },
  {
    id: "scene6",
    number: 6,
    title: "API · Temperature Config",
    audioFile: `${AUDIO_BASE}/scene_06_technical_scene_6.wav`,
    voiceSec: 12.44,
    sceneFrames: toFrames(12.44), // 389
  },
  {
    id: "scene7",
    number: 7,
    title: "Outro · Top-K & Top-P",
    audioFile: `${AUDIO_BASE}/scene_07_inspirational_scene_7.wav`,
    voiceSec: 11.78,
    sceneFrames: toFrames(11.78), // 369
  },
] as const;

export const getTempScene = (id: TempSceneId): TempSceneMeta => {
  const found = TEMP_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 9 scene: ${id}`);
  }
  return found;
};

// Precomputed global start frames inside TransitionSeries for camera & lighting sync
export const TEMP_SCENE_STARTS: Record<TempSceneId, number> = (() => {
  const map = {} as Record<TempSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < TEMP_SCENES.length; i++) {
    const s = TEMP_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - TEMP_TRANSITION_FRAMES;
  }
  return map;
})();

export const TEMP_TOTAL_FRAMES =
  TEMP_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (TEMP_SCENES.length - 1) * TEMP_TRANSITION_FRAMES;

// Candidate tokens for live Softmax(logits / T) probability visualizations
export const TEMP_TOKENS = [
  { label: "sky", logit: 2.35 },
  { label: "stars", logit: 1.45 },
  { label: "ocean", logit: 1.05 },
  { label: "dream", logit: 0.65 },
  { label: "echo", logit: 0.3 },
] as const;

export const softmaxWithTemp = (
  temp: number,
  logits: readonly number[] = TEMP_TOKENS.map((t) => t.logit),
): number[] => {
  const safeT = Math.max(0.16, temp);
  const maxL = Math.max(...logits);
  const exps = logits.map((l) => Math.exp((l - maxL) / safeT));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => (e / sum) * 100);
};
