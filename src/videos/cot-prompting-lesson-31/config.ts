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

export const COT31_BANGLA = `${hind}, ${inter}, sans-serif`;
export const COT31_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const COT31_MONO = `${mono}, monospace`;

export const COT31_FPS = 30;
export const COT31_WIDTH = 1080;
export const COT31_HEIGHT = 1920;

// Facebook Reels safe zones:
// - Top > 10% (192px) so hook text clears top header
// - Bottom > 18% (346px) so captions sit cleanly above FB UI
// - Right >= 136px to clear FB like/comment/share action rail
export const COT31_SAFE = {
  top: 205,
  bottom: 370,
  left: 68,
  right: 136,
} as const;

export const COT31_AUDIO =
  "AI video audio/lesson 31(CoT)/full_narration_merged_all_scenes.wav";
// Reuse exact brand ambient BGM and signature developer hero plate for cross-lesson consistency
export const COT31_BGM = "few-shot-lesson-29/bgm-ambient.wav";
export const COT31_DEV_HERO = "few-shot-lesson-29/dev-hero.png";

export const HOOK_TEXT = "ChatGPT-কে code দিলে ভুল fix করে?";
export const THUMBNAIL_TEXT = "ভুল Fix কেন?";

export const cotPromptingLesson31Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasBgm: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type CoTPromptingLesson31Props = z.infer<
  typeof cotPromptingLesson31Schema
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

export type Cot31Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..06.wav (= 41.310s total, matching full_narration_merged_all_scenes.wav)
// Every single word matches narration_subtitles.srt verbatim; cue splits align to detected WAV speech pauses.
export const COT31_SCENES: Cot31Scene[] = [
  {
    id: 1,
    title: "Hook, Wrong Middle Step & CoT Reveal",
    startSec: 0,
    endSec: 7.77,
    cues: [
      {
        fromSec: 0,
        toSec: 3.7,
        text: "AI উত্তর দেয়, কিন্তু মাঝের হিসাবটাই যদি ভুল হয়?",
        warnWords: ["ভুল"],
      },
      {
        fromSec: 3.7,
        toSec: 7.77,
        text: "এই সমস্যার সমাধানে কাজে আসে Chain-of-Thought Prompting।",
      },
    ],
  },
  {
    id: 2,
    title: "Direct Answer vs Step-by-Step Breakdown",
    startSec: 7.77,
    endSec: 13.18,
    cues: [
      {
        fromSec: 0,
        toSec: 2.4,
        text: "এখানে AI-কে সরাসরি উত্তর না দিয়ে",
        warnWords: ["সরাসরি"],
      },
      {
        fromSec: 2.4,
        toSec: 5.41,
        text: "সমস্যাটিকে ছোট ছোট ধাপে সমাধান করতে বলা হয়।",
      },
    ],
  },
  {
    id: 3,
    title: "Discount Example Setup ($120, 25% Discount)",
    startSec: 13.18,
    endSec: 19.3,
    cues: [
      {
        fromSec: 0,
        toSec: 3.92,
        text: "ধরো, একশ বিশ ডলারের পণ্যে পঁচিশ শতাংশ Discount।",
      },
      {
        fromSec: 3.92,
        toSec: 6.12,
        text: "প্রথমে Discount হিসাব করবে।",
      },
    ],
  },
  {
    id: 4,
    title: "Step-by-Step Math ($30 Discount → $90 Final)",
    startSec: 19.3,
    endSec: 26.24,
    cues: [
      {
        fromSec: 0,
        toSec: 3.18,
        text: "একশ বিশের পঁচিশ শতাংশ মানে ত্রিশ ডলার।",
      },
      {
        fromSec: 3.18,
        toSec: 6.94,
        text: "এবার মূল দাম থেকে ত্রিশ বাদ দিলে থাকে নব্বই ডলার।",
      },
    ],
  },
  {
    id: 5,
    title: "Inspecting Intermediate Steps & Caution",
    startSec: 26.24,
    endSec: 33.0,
    cues: [
      {
        fromSec: 0,
        toSec: 2.53,
        text: "এভাবে intermediate steps যাচাই করা যায়।",
      },
      {
        fromSec: 2.53,
        toSec: 6.76,
        text: "তবে মনে রেখো, AI-এর প্রতিটি reasoning সঠিক নাও হতে পারে।",
        warnWords: ["সঠিক", "নাও"],
      },
    ],
  },
  {
    id: 6,
    title: "Ending Question, Comment/Follow CTA & Loop",
    startSec: 33.0,
    endSec: 41.31,
    cues: [
      {
        fromSec: 0,
        toSec: 4.5,
        text: "তুমিও কি AI-কে শুধু উত্তর নয়, ধাপে ধাপে সমাধান করতে বলো?",
      },
      {
        fromSec: 4.5,
        toSec: 5.75,
        text: "কমেন্টে জানাও।",
      },
      {
        fromSec: 5.75,
        toSec: 8.31,
        text: "এমন AI Engineering শিখতে Follow করো।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(COT31_SCENES[id - 1].startSec * COT31_FPS);

export const sceneEnd = (id: number) =>
  id === COT31_SCENES.length
    ? Math.ceil(COT31_SCENES[id - 1].endSec * COT31_FPS)
    : Math.round(COT31_SCENES[id - 1].endSec * COT31_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const COT31_TOTAL_FRAMES = sceneEnd(COT31_SCENES.length);
