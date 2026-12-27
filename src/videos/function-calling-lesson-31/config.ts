import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", {
  weights: ["600", "700"],
  subsets: ["bengali", "latin"],
});
const { fontFamily: inter } = loadInter("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
const { fontFamily: mono } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FC31_BANGLA = `${hind}, ${inter}, sans-serif`;
export const FC31_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const FC31_MONO = `${mono}, monospace`;

export const FC31_FPS = 30;
export const FC31_WIDTH = 1080;
export const FC31_HEIGHT = 1920;

// Facebook Reels safe zones:
// - Top > 10% (192px) so hook text clears top header
// - Bottom > 18% (346px) so captions sit cleanly above FB UI
// - Right >= 136px to clear FB like/comment/share action rail
export const FC31_SAFE = {
  top: 205,
  bottom: 370,
  left: 68,
  right: 136,
} as const;

export const FC31_AUDIO =
  "AI video audio/lesson 31(Function Calling)/full_narration_merged_all_scenes.wav";
// Reuse brand ambient BGM and signature Bangladeshi developer hero plate for cross-lesson consistency
export const FC31_BGM = "few-shot-lesson-29/bgm-ambient.wav";
export const FC31_DEV_HERO = "few-shot-lesson-29/dev-hero.png";

export const HOOK_TEXT = "ChatGPT-কে code দিলে ভুল fix করে?";
export const THUMBNAIL_TEXT = "ভুল Fix কেন?";

export const functionCallingLesson31Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasBgm: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type FunctionCallingLesson31Props = z.infer<
  typeof functionCallingLesson31Schema
>;

// Brand palette: Dark Navy, Neon Cyan (#22D3EE), Purple (#A855F7), Yellow (#FACC15) ONLY for hook/warning
export const C = {
  bg: "#050916",
  bg2: "#0B132B",
  card: "rgba(10, 18, 40, 0.90)",
  cardSolid: "#0B132B",
  editor: "rgba(6, 11, 26, 0.96)",
  border: "rgba(255,255,255,0.16)",
  text: "#F8FAFC",
  muted: "#94A3B8",
  cyan: "#22D3EE",
  purple: "#A855F7",
  yellow: "#FACC15",
  red: "#FB7185",
  green: "#34D399",
} as const;

export type SubtitleCue = {
  /** Offset in seconds from the start of this scene */
  fromSec: number;
  /** Offset in seconds when cue ends inside this scene */
  toSec: number;
  /** Exact verbatim text from narration_subtitles.srt */
  text: string;
  /** Optional warning/hook keywords highlighted in yellow; otherwise cyan karaoke */
  warnWords?: string[];
};

export type Fc31Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..06.wav (= 36.900s total, matching full_narration_merged_all_scenes.wav)
// Every single word matches narration_subtitles.srt verbatim; cue splits align to detected WAV speech pauses.
export const FC31_SCENES: Fc31Scene[] = [
  {
    id: 1,
    title: "Hook, Text-Only Problem & Function Calling Reveal",
    startSec: 0,
    endSec: 5.82,
    cues: [
      {
        fromSec: 0,
        toSec: 3.6,
        text: "তোমার AI শুধু কথা বলে, কাজ করতে পারে না কেন?",
        warnWords: ["না", "কেন?"],
      },
      {
        fromSec: 3.6,
        toSec: 5.82,
        text: "এর সমাধান হলো Function Calling!",
      },
    ],
  },
  {
    id: 2,
    title: "LLM Instruction Bridge to External Tools & APIs",
    startSec: 5.82,
    endSec: 11.38,
    cues: [
      {
        fromSec: 0,
        toSec: 2.6,
        text: "এটি LLM-কে External Tools এবং APIs",
      },
      {
        fromSec: 2.6,
        toSec: 5.56,
        text: "ব্যবহারের নির্দেশনা তৈরি করতে সাহায্য করে।",
      },
    ],
  },
  {
    id: 3,
    title: "Dhaka Weather Prompt & get_weather Selection",
    startSec: 11.38,
    endSec: 17.08,
    cues: [
      {
        fromSec: 0,
        toSec: 2.8,
        text: "ধরো, তুমি বললে ঢাকার আবহাওয়া জানাও।",
      },
      {
        fromSec: 2.8,
        toSec: 5.7,
        text: "AI তখন get_weather Function নির্বাচন করবে।",
      },
    ],
  },
  {
    id: 4,
    title: "Model Arguments (city: Dhaka) & Open-Loop Cliffhanger",
    startSec: 17.08,
    endSec: 23.81,
    cues: [
      {
        fromSec: 0,
        toSec: 2.9,
        text: "এরপর Model প্রয়োজনীয় Arguments তৈরি করে।",
      },
      {
        fromSec: 2.9,
        toSec: 5.0,
        text: "যেমন city Dhaka।",
      },
      {
        fromSec: 5.0,
        toSec: 6.73,
        text: "কিন্তু এখানেই কাজ শেষ নয়!",
        warnWords: ["শেষ", "নয়!"],
      },
    ],
  },
  {
    id: 5,
    title: "Application Executes Function, Fetches API Data & Returns Result",
    startSec: 23.81,
    endSec: 29.81,
    cues: [
      {
        fromSec: 0,
        toSec: 4.05,
        text: "তোমার Application Function Execute করে API থেকে Data আনবে।",
      },
      {
        fromSec: 4.05,
        toSec: 6.0,
        text: "Result আবার LLM-কে পাঠাবে।",
      },
    ],
  },
  {
    id: 6,
    title: "Final LLM Answer, Question (বুঝলে?), Follow CTA & Seamless Loop",
    startSec: 29.81,
    endSec: 36.9,
    cues: [
      {
        fromSec: 0,
        toSec: 2.25,
        text: "LLM এবার উত্তর দেবে। বুঝলে?",
      },
      {
        fromSec: 2.25,
        toSec: 5.05,
        text: "এমন AI Engineering শিখতে Follow করো।",
      },
      {
        fromSec: 5.05,
        toSec: 7.09,
        text: "তোমার AI-ও শুধু কথা বলবে না!",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(FC31_SCENES[id - 1].startSec * FC31_FPS);

export const sceneEnd = (id: number) =>
  id === FC31_SCENES.length
    ? Math.ceil(FC31_SCENES[id - 1].endSec * FC31_FPS)
    : Math.round(FC31_SCENES[id - 1].endSec * FC31_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const FC31_TOTAL_FRAMES = sceneEnd(FC31_SCENES.length);
