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

export const RA30_BANGLA = `${hind}, ${inter}, sans-serif`;
export const RA30_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const RA30_MONO = `${mono}, monospace`;

export const RA30_FPS = 30;
export const RA30_WIDTH = 1080;
export const RA30_HEIGHT = 1920;

// Facebook Reels safe zones:
// - Top > 10% (192px) so hook text clears top header
// - Bottom > 18% (346px) so captions sit cleanly above FB UI
// - Right >= 136px to clear FB like/comment/share action rail
export const RA30_SAFE = {
  top: 205,
  bottom: 370,
  left: 68,
  right: 136,
} as const;

export const RA30_AUDIO =
  "AI video audio/lesson 30(ReAct Prompting)/full_narration_merged_all_scenes.wav";
// Reuse exact brand ambient BGM and signature developer hero plate for cross-lesson consistency
export const RA30_BGM = "few-shot-lesson-29/bgm-ambient.wav";
export const RA30_DEV_HERO = "few-shot-lesson-29/dev-hero.png";

export const HOOK_TEXT = "ChatGPT-কে code দিলে ভুল fix করে?";
export const THUMBNAIL_TEXT = "ভুল Fix কেন?";

export const reactPromptingLesson30Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasBgm: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type ReactPromptingLesson30Props = z.infer<
  typeof reactPromptingLesson30Schema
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

export type Ra30Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..06.wav (= 34.620s total, matching full_narration_merged_all_scenes.wav)
// Every single word matches narration_subtitles.srt verbatim; cue splits align to detected WAV speech pauses.
export const RA30_SCENES: Ra30Scene[] = [
  {
    id: 1,
    title: "Hook & External Tools Pivot",
    startSec: 0,
    endSec: 4.98,
    cues: [
      {
        fromSec: 0,
        toSec: 1.75,
        text: "AI শুধু উত্তর দেয় কেন?",
        warnWords: ["কেন?"],
      },
      {
        fromSec: 1.75,
        toSec: 4.98,
        text: "এবার তাকে দিয়ে বাইরের Tools ব্যবহার করে কাজ করিয়ে নিন!",
      },
    ],
  },
  {
    id: 2,
    title: "ReAct = Reason and Act",
    startSec: 4.98,
    endSec: 12.06,
    cues: [
      {
        fromSec: 0,
        toSec: 2.33,
        text: "ReAct মানে Reason and Act।",
      },
      {
        fromSec: 2.33,
        toSec: 4.33,
        text: "এখানে AI চিন্তা করে,",
      },
      {
        fromSec: 4.33,
        toSec: 7.08,
        text: "প্রয়োজন অনুযায়ী External Tools ব্যবহার করে।",
      },
    ],
  },
  {
    id: 3,
    title: "Dhaka Weather Need Detection",
    startSec: 12.06,
    endSec: 17.27,
    cues: [
      {
        fromSec: 0,
        toSec: 2.02,
        text: "ধরুন, ঢাকার Weather জানতে চান।",
      },
      {
        fromSec: 2.02,
        toSec: 5.21,
        text: "AI প্রথমে বুঝবে, তার Live Weather Data প্রয়োজন।",
      },
    ],
  },
  {
    id: 4,
    title: "Weather API Call & Observation",
    startSec: 17.27,
    endSec: 23.13,
    cues: [
      {
        fromSec: 0,
        toSec: 2.15,
        text: "এরপর Weather API Call করবে,",
      },
      {
        fromSec: 2.15,
        toSec: 3.72,
        text: "Result পর্যবেক্ষণ করবে",
      },
      {
        fromSec: 3.72,
        toSec: 5.86,
        text: "এবং পাওয়া Data বিশ্লেষণ করবে।",
      },
    ],
  },
  {
    id: 5,
    title: "Reason, Action & Observation Loop",
    startSec: 23.13,
    endSec: 29.62,
    cues: [
      {
        fromSec: 0,
        toSec: 4.35,
        text: "এভাবেই Reason, Action এবং Observation Loop অনুসরণ করে",
      },
      {
        fromSec: 4.35,
        toSec: 6.49,
        text: "AI জটিল কাজ সম্পন্ন করতে পারে।",
      },
    ],
  },
  {
    id: 6,
    title: "ReAct Payoff, Question & Seamless Loop",
    startSec: 29.62,
    endSec: 34.62,
    cues: [
      {
        fromSec: 0,
        toSec: 1.4,
        text: "এটাই ReAct Prompting!",
      },
      {
        fromSec: 1.4,
        toSec: 5.0,
        text: "এমন আরও AI Engineering শিখতে Follow করুন AI শিখি।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(RA30_SCENES[id - 1].startSec * RA30_FPS);

export const sceneEnd = (id: number) =>
  id === RA30_SCENES.length
    ? Math.ceil(RA30_SCENES[id - 1].endSec * RA30_FPS)
    : Math.round(RA30_SCENES[id - 1].endSec * RA30_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const RA30_TOTAL_FRAMES = sceneEnd(RA30_SCENES.length);
