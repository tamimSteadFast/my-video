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

export const FS29_BANGLA = `${hind}, ${inter}, sans-serif`;
export const FS29_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const FS29_MONO = `${mono}, monospace`;

export const FS29_FPS = 30;
export const FS29_WIDTH = 1080;
export const FS29_HEIGHT = 1920;

// Facebook Reels safe zones:
// - Top > 10% (192px) so hook text clears top header
// - Bottom > 18% (346px) so captions sit cleanly above FB UI
// - Right >= 130px to clear FB like/comment/share action buttons
export const FS29_SAFE = {
  top: 205,
  bottom: 370,
  left: 68,
  right: 136,
} as const;

export const FS29_AUDIO =
  "AI video audio/lesson 29(Few-Shot Prompting)/full_narration_merged_all_scenes.wav";
export const FS29_BGM = "few-shot-lesson-29/bgm-ambient.wav";
export const FS29_DEV_HERO = "few-shot-lesson-29/dev-hero.png";

export const HOOK_TEXT = "ChatGPT-কে code দিলে ভুল fix করে?";
export const THUMBNAIL_TEXT = "ভুল Fix কেন?";

export const fewShotPromptingLesson29Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasBgm: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type FewShotPromptingLesson29Props = z.infer<
  typeof fewShotPromptingLesson29Schema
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

export type Fs29Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..06.wav (= 41.250s total, matching full_narration_merged_all_scenes.wav)
// Every word matches narration_subtitles.srt verbatim; cue splits align to detected WAV speech pauses.
export const FS29_SCENES: Fs29Scene[] = [
  {
    id: 1,
    title: "Hook & Open Loop",
    startSec: 0,
    endSec: 6.28,
    cues: [
      {
        fromSec: 0,
        toSec: 3.9,
        text: "AI-কে বারবার instruction দিয়েও কি expected output পাচ্ছো না?",
        warnWords: ["পাচ্ছো", "না?"],
      },
      {
        fromSec: 3.9,
        toSec: 6.28,
        text: "তাহলে একটা technique তোমার কাজে আসবে।",
      },
    ],
  },
  {
    id: 2,
    title: "Few-Shot Prompting Reveal",
    startSec: 6.28,
    endSec: 13.07,
    cues: [
      {
        fromSec: 0,
        toSec: 1.77,
        text: "এর নাম Few-Shot Prompting।",
      },
      {
        fromSec: 1.77,
        toSec: 4.78,
        text: "এখানে AI-কে instruction দেওয়ার পাশাপাশি",
      },
      {
        fromSec: 4.78,
        toSec: 6.79,
        text: "কয়েকটি সঠিক example দেখানো হয়।",
      },
    ],
  },
  {
    id: 3,
    title: "Pattern Learning Engine",
    startSec: 13.07,
    endSec: 19.42,
    cues: [
      {
        fromSec: 0,
        toSec: 4.12,
        text: "এই examples দেখে AI input এবং output-এর pattern বুঝে",
      },
      {
        fromSec: 4.12,
        toSec: 6.35,
        text: "নতুন input-এর জন্য response তৈরি করে।",
      },
    ],
  },
  {
    id: 4,
    title: "Customer Feedback Examples",
    startSec: 19.42,
    endSec: 27.04,
    cues: [
      {
        fromSec: 0,
        toSec: 2.83,
        text: "ধরো, customer feedback classify করবে।",
      },
      {
        fromSec: 2.83,
        toSec: 5.35,
        text: "Amazing service মানে Positive,",
      },
      {
        fromSec: 5.35,
        toSec: 7.62,
        text: "আর Bad product মানে Negative।",
      },
    ],
  },
  {
    id: 5,
    title: "Live Inference on New Feedback",
    startSec: 27.04,
    endSec: 33.36,
    cues: [
      {
        fromSec: 0,
        toSec: 1.52,
        text: "এখন নতুন feedback দিলে",
      },
      {
        fromSec: 1.52,
        toSec: 3.85,
        text: "AI আগের examples অনুসরণ করে",
      },
      {
        fromSec: 3.85,
        toSec: 6.32,
        text: "Positive অথবা Negative output দিতে পারে।",
      },
    ],
  },
  {
    id: 6,
    title: "Consistency, Question & Seamless Loop",
    startSec: 33.36,
    endSec: 41.25,
    cues: [
      {
        fromSec: 0,
        toSec: 2.8,
        text: "মনে রেখো, examples হতে হবে consistent।",
      },
      {
        fromSec: 2.8,
        toSec: 6.22,
        text: "এবার বলো, তোমার application-এ কোথায় এটি ব্যবহার করবে?",
      },
      {
        fromSec: 6.22,
        toSec: 7.89,
        text: "এমন আরও শিখতে Follow করো।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(FS29_SCENES[id - 1].startSec * FS29_FPS);

export const sceneEnd = (id: number) =>
  id === FS29_SCENES.length
    ? Math.ceil(FS29_SCENES[id - 1].endSec * FS29_FPS)
    : Math.round(FS29_SCENES[id - 1].endSec * FS29_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const FS29_TOTAL_FRAMES = sceneEnd(FS29_SCENES.length);
