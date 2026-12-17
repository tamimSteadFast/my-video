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

export const INF24_BANGLA = `${hind}, ${inter}, sans-serif`;
export const INF24_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const INF24_MONO = `${mono}, monospace`;

export const INF24_FPS = 30;
export const INF24_WIDTH = 1080;
export const INF24_HEIGHT = 1920;
// Facebook Reels safe zones: clears top header, bottom caption/CTA dock, and right-edge action icons
export const INF24_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const INF24_AUDIO =
  "AI video audio/lesson 24(Inference Eng)/full_narration_merged_all_scenes.wav";

export const inferenceEngineeringLesson24Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type InferenceEngineeringLesson24Props = z.infer<
  typeof inferenceEngineeringLesson24Schema
>;

// Consistent cinematic AI Engineering dark palette
export const C = {
  bg: "#060A18",
  bg2: "#0E1632",
  card: "rgba(13, 21, 46, 0.90)",
  cardSolid: "#0D152E",
  border: "rgba(255,255,255,0.16)",
  text: "#F1F5FF",
  muted: "#94A3C8",
  cyan: "#22D3EE",
  amber: "#FBBF24",
  violet: "#A78BFA",
  green: "#34D399",
  red: "#FB7185",
  blue: "#60A5FA",
} as const;

export type SubtitleCue = {
  /** Offset in seconds from the start of this scene */
  fromSec: number;
  /** Offset in seconds when cue ends inside this scene */
  toSec: number;
  /** Concise Bangla caption line(s) for mobile readability */
  text: string;
};

export type Inf24Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..08.wav (= 123.74s total, matching full_narration_merged_all_scenes.wav)
export const INF24_SCENES: Inf24Scene[] = [
  {
    id: 1,
    title: "The Scale Hook & Inference Reveal",
    startSec: 0,
    endSec: 16.51,
    cues: [
      { fromSec: 0, toSec: 2.65, text: "আমরা প্রতিদিন ChatGPT ব্যবহার করছি।" },
      {
        fromSec: 2.65,
        toSec: 7.1,
        text: "কিন্তু কখনো কি ভেবেছ, লক্ষ লক্ষ User যখন একসঙ্গে AI-কে প্রশ্ন করে,",
      },
      {
        fromSec: 7.1,
        toSec: 10.55,
        text: "তখন AI কীভাবে এত দ্রুত Response দেয়?",
      },
      {
        fromSec: 10.55,
        toSec: 15.0,
        text: "এর পেছনে কাজ করে একটি গুরুত্বপূর্ণ Engineering Discipline,",
      },
      { fromSec: 15.0, toSec: 16.51, text: "যার নাম Inference Engineering।" },
    ],
  },
  {
    id: 2,
    title: "Definition & Core Goals",
    startSec: 16.51,
    endSec: 32.04,
    cues: [
      {
        fromSec: 0,
        toSec: 6.1,
        text: "Inference Engineering হলো Generative AI Model-কে Production Environment-এ",
      },
      {
        fromSec: 6.1,
        toSec: 11.85,
        text: "দ্রুত, কম খরচে এবং Reliable ভাবে চালানোর Engineering Practice।",
      },
      {
        fromSec: 11.85,
        toSec: 15.53,
        text: "এর লক্ষ্য হলো Latency কমানো, Throughput বাড়ানো এবং Infrastructure Cost নিয়ন্ত্রণ করা।",
      },
    ],
  },
  {
    id: 3,
    title: "Training vs. Inference",
    startSec: 32.04,
    endSec: 44.45,
    cues: [
      {
        fromSec: 0,
        toSec: 3.25,
        text: "প্রথমে Training এবং Inference-এর পার্থক্য বুঝতে হবে।",
      },
      {
        fromSec: 3.25,
        toSec: 6.15,
        text: "Training-এর সময় Model-কে Data দিয়ে শেখানো হয়।",
      },
      {
        fromSec: 6.15,
        toSec: 9.55,
        text: "আর Inference-এর সময় সেই Trained Model ব্যবহার করে",
      },
      {
        fromSec: 9.55,
        toSec: 12.41,
        text: "User-এর Input থেকে নতুন Output তৈরি করা হয়।",
      },
    ],
  },
  {
    id: 4,
    title: "GPU Optimization & CUDA",
    startSec: 44.45,
    endSec: 60.89,
    cues: [
      {
        fromSec: 0,
        toSec: 4.5,
        text: "Inference Engineering-এর একটি গুরুত্বপূর্ণ অংশ হলো GPU Optimization।",
      },
      {
        fromSec: 4.5,
        toSec: 10.85,
        text: "GPU-এর Parallel Computing Capability ব্যবহার করে Matrix Multiplication দ্রুত সম্পন্ন করা হয়।",
      },
      {
        fromSec: 10.85,
        toSec: 16.44,
        text: "এখানে CUDA, GPU Memory এবং Kernel Optimization গুরুত্বপূর্ণ ভূমিকা পালন করে।",
      },
    ],
  },
  {
    id: 5,
    title: "Batching, Quantization & KV Cache",
    startSec: 60.89,
    endSec: 77.75,
    cues: [
      {
        fromSec: 0,
        toSec: 5.1,
        text: "Performance বাড়ানোর জন্য ব্যবহার করা হয় Batching, Quantization এবং KV Cache।",
      },
      {
        fromSec: 5.1,
        toSec: 9.0,
        text: "Batching একসঙ্গে একাধিক Request Process করতে সাহায্য করে।",
      },
      {
        fromSec: 9.0,
        toSec: 12.1,
        text: "Quantization Model-এর Memory Usage কমাতে পারে।",
      },
      {
        fromSec: 12.1,
        toSec: 16.86,
        text: "আর KV Cache আগের Computation Reuse করে Generation দ্রুত করতে সাহায্য করে।",
      },
    ],
  },
  {
    id: 6,
    title: "Model Serving & Kubernetes Autoscaling",
    startSec: 77.75,
    endSec: 91.87,
    cues: [
      {
        fromSec: 0,
        toSec: 7.35,
        text: "Production Environment-এ হাজার হাজার User-এর Request Handle করতে Model Serving এবং Kubernetes Autoscaling ব্যবহার করা হয়।",
      },
      {
        fromSec: 7.35,
        toSec: 14.12,
        text: "vLLM, SGLang, Docker এবং Kubernetes এই ধরনের Infrastructure তৈরিতে গুরুত্বপূর্ণ Technology।",
      },
    ],
  },
  {
    id: 7,
    title: "Inference Metrics & Efficiency",
    startSec: 91.87,
    endSec: 106.9,
    cues: [
      {
        fromSec: 0,
        toSec: 5.2,
        text: "একজন Inference Engineer Latency, Time To First Token,",
      },
      {
        fromSec: 5.2,
        toSec: 10.25,
        text: "Throughput, Tokens Per Second এবং GPU Utilization-এর মতো Performance Metrics Monitor করেন।",
      },
      {
        fromSec: 10.25,
        toSec: 15.03,
        text: "কারণ শুধু Model চালু রাখাই যথেষ্ট নয়, Model-কে Efficient ভাবে চালাতে হয়।",
      },
    ],
  },
  {
    id: 8,
    title: "AI Engineer Roadmap & Next Build",
    startSec: 106.9,
    endSec: 123.74,
    cues: [
      {
        fromSec: 0,
        toSec: 7.5,
        text: "একজন AI Engineer হিসেবে Inference Engineering শেখা তোমাকে Production-Ready AI System তৈরি করতে সাহায্য করবে।",
      },
      {
        fromSec: 7.5,
        toSec: 16.84,
        text: "আমাদের পরবর্তী লক্ষ্য হবে Python, FastAPI, vLLM এবং Docker ব্যবহার করে একটি Real-world LLM Inference API তৈরি করা।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(INF24_SCENES[id - 1].startSec * INF24_FPS);

export const sceneEnd = (id: number) =>
  id === INF24_SCENES.length
    ? Math.ceil(INF24_SCENES[id - 1].endSec * INF24_FPS)
    : Math.round(INF24_SCENES[id - 1].endSec * INF24_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const INF24_TOTAL_FRAMES = sceneEnd(INF24_SCENES.length);
