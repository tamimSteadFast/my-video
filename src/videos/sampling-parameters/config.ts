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

export const SP_DISPLAY = `${spaceGrotesk}, sans-serif`;
export const SP_MONO = `${jetBrainsMono}, monospace`;

export const SP_FPS = 30;
export const SP_WIDTH = 1080;
export const SP_HEIGHT = 1920;
export const SP_LEAD_SEC = 0.2;
export const SP_TAIL_SEC = 0.3;
export const SP_TRANSITION_FRAMES = 12;

// Strict Facebook Reels 9:16 (1080x1920) safe zone to guarantee zero cropping or UI overlap
export const SP_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const samplingParamsSchema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});

export type SamplingParamsProps = z.infer<typeof samplingParamsSchema>;

export const SAMPLING_PARAMS_DEFAULT_PROPS: SamplingParamsProps = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
};

// Dark Navy & Glowing Cyan / Neon Blue Futuristic 3D Documentary Palette
export const SP_C = {
  bg: "#020617",
  bgDeep: "#030A1F",
  navy: "#071330",
  navyCard: "rgba(6, 16, 42, 0.86)",
  navyGlass: "rgba(9, 22, 56, 0.72)",
  cyan: "#00D4FF",
  cyanBright: "#5EF2FF",
  neonBlue: "#2563EB",
  skyBlue: "#38BDF8",
  indigo: "#6366F1",
  amber: "#F59E0B",
  rose: "#F43F5E",
  emerald: "#10B981",
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#7C93B8",
  borderCyan: "rgba(0, 212, 255, 0.38)",
  borderBlue: "rgba(56, 189, 248, 0.26)",
  borderSubtle: "rgba(148, 163, 184, 0.16)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 8 ( Sampling Parameters)";

export type SpSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8"
  | "scene9";

export type SpSceneMeta = {
  readonly id: SpSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly cameraAngle: number;
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + SP_LEAD_SEC + SP_TAIL_SEC) * SP_FPS);

export const SP_SCENES: readonly SpSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · Prompt Divergence",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 13.74,
    sceneFrames: toFrames(13.74), // 428
    cameraAngle: 0,
  },
  {
    id: "scene2",
    number: 2,
    title: "Definition · LLM Control Matrix",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 11.81,
    sceneFrames: toFrames(11.81), // 370
    cameraAngle: 0.45,
  },
  {
    id: "scene3",
    number: 3,
    title: "Probabilities · Token Distribution",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 17.31,
    sceneFrames: toFrames(17.31), // 535
    cameraAngle: 0.9,
  },
  {
    id: "scene4",
    number: 4,
    title: "Temperature · Randomness Control",
    audioFile: `${AUDIO_BASE}/scene_04_educational_scene_4.wav`,
    voiceSec: 16.38,
    sceneFrames: toFrames(16.38), // 507
    cameraAngle: 1.35,
  },
  {
    id: "scene5",
    number: 5,
    title: "Top-K · Candidate Cutoff",
    audioFile: `${AUDIO_BASE}/scene_05_explanatory_scene_5.wav`,
    voiceSec: 15.11,
    sceneFrames: toFrames(15.11), // 469
    cameraAngle: 1.8,
  },
  {
    id: "scene6",
    number: 6,
    title: "Top-P · Nucleus Sampling",
    audioFile: `${AUDIO_BASE}/scene_06_analytical_scene_6.wav`,
    voiceSec: 17.43,
    sceneFrames: toFrames(17.43), // 538
    cameraAngle: 2.25,
  },
  {
    id: "scene7",
    number: 7,
    title: "Penalties & Max Tokens",
    audioFile: `${AUDIO_BASE}/scene_07_educational_scene_7.wav`,
    voiceSec: 15.46,
    sceneFrames: toFrames(15.46), // 479
    cameraAngle: 2.7,
  },
  {
    id: "scene8",
    number: 8,
    title: "AI Engineering · Model + Config",
    audioFile: `${AUDIO_BASE}/scene_08_inspirational_scene_8.wav`,
    voiceSec: 17.94,
    sceneFrames: toFrames(17.94), // 554
    cameraAngle: 3.15,
  },
  {
    id: "scene9",
    number: 9,
    title: "Outro · Sampling Trio",
    audioFile: `${AUDIO_BASE}/scene_09_engaging_scene_9.wav`,
    voiceSec: 10.0,
    sceneFrames: toFrames(10.0), // 315
    cameraAngle: 3.6,
  },
] as const;

export const getSpScene = (id: SpSceneId): SpSceneMeta => {
  const found = SP_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 8 scene: ${id}`);
  }
  return found;
};

export const SP_TOTAL_FRAMES =
  SP_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (SP_SCENES.length - 1) * SP_TRANSITION_FRAMES;

export const BASE_TOKENS = [
  { label: "Bright", prob: 40, color: SP_C.cyan },
  { label: "Exciting", prob: 30, color: SP_C.skyBlue },
  { label: "Promising", prob: 20, color: SP_C.neonBlue },
  { label: "Challenging", prob: 10, color: SP_C.indigo },
] as const;
