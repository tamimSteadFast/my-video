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

export const VDB_DISPLAY = `${spaceGrotesk}, "Noto Sans Bengali", "Hind Siliguri", sans-serif`;
export const VDB_MONO = `${jetBrainsMono}, monospace`;
export const VDB_BANGLA = `"Noto Sans Bengali", "Hind Siliguri", ${spaceGrotesk}, sans-serif`;

export const VDB_FPS = 30;
export const VDB_WIDTH = 1080;
export const VDB_HEIGHT = 1920;
export const VDB_LEAD_SEC = 0.2;
export const VDB_TAIL_SEC = 0.3;
export const VDB_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const VDB_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const vectorDbLesson16Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(true),
});

export type VectorDbLesson16Props = z.infer<typeof vectorDbLesson16Schema>;

export const VDB_LESSON_16_DEFAULT_PROPS: VectorDbLesson16Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: true,
};

// "Quantum Lattice & Semantic Vault" Palette
export const VDB_C = {
  bg: "#030614",
  bgDeep: "#090D24",
  indigoMid: "#111638",
  slate: "#0F172A",
  card: "rgba(10, 14, 36, 0.90)",
  glass: "rgba(15, 22, 54, 0.78)",

  // Primary Vector / Index Electric Violet
  violet: "#8B5CF6",
  violetBright: "#A78BFA",
  violetDeep: "#5B21B6",
  violetGlow: "rgba(139, 92, 246, 0.46)",

  // Query / Active Beam Laser Cyan
  cyan: "#06B6D4",
  cyanBright: "#67E8F9",
  cyanNeon: "#22D3EE",
  cyanDeep: "#0E7490",
  cyanGlow: "rgba(34, 211, 238, 0.44)",

  // Match / Retrieved Result Neon Emerald
  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldDeep: "#047857",
  emeraldGlow: "rgba(16, 185, 129, 0.44)",

  // Math / Distance Highlight Warm Amber
  amber: "#F59E0B",
  amberBright: "#FCD34D",
  amberGlow: "rgba(245, 158, 11, 0.42)",

  // Legacy Keyword Miss Crimson
  crimson: "#F43F5E",
  crimsonBright: "#FDA4AF",
  crimsonGlow: "rgba(244, 63, 94, 0.42)",

  // Typography & Borders
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#64748B",
  borderSubtle: "rgba(139, 92, 246, 0.24)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 16(vector db)";

export type VdbSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8"
  | "scene9"
  | "scene10";

export type SubtitleCue = {
  readonly startRatio: number;
  readonly text: string;
};

export type VdbSceneMeta = {
  readonly id: VdbSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
  readonly subtitleCues: readonly SubtitleCue[];
};

const toFrames = (voiceSec: number): number =>
  Math.ceil((voiceSec + VDB_LEAD_SEC + VDB_TAIL_SEC) * VDB_FPS);

export const VDB_SCENES: readonly VdbSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · AI Chatbot Retrieval",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 16.04,
    sceneFrames: toFrames(16.04), // 497
    subtitle:
      "ধরো, তুমি একটি AI Chatbot তৈরি করেছ। User যখন প্রশ্ন করে, তখন Chatbot কীভাবে হাজার হাজার Document থেকে সবচেয়ে Relevant Information খুঁজে বের করে? এর পেছনে গুরুত্বপূর্ণ একটি Technology হলো Vector Database।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "ধরো, তুমি একটি AI Chatbot তৈরি করেছ।",
      },
      {
        startRatio: 0.22,
        text: "User যখন প্রশ্ন করে, তখন Chatbot কীভাবে হাজার হাজার Document থেকে",
      },
      {
        startRatio: 0.52,
        text: "সবচেয়ে Relevant Information খুঁজে বের করে?",
      },
      {
        startRatio: 0.74,
        text: "এর পেছনে গুরুত্বপূর্ণ একটি Technology হলো Vector Database।",
      },
    ],
  },
  {
    id: "scene2",
    number: 2,
    title: "Definition · Specialized Semantic DB",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 15.1,
    sceneFrames: toFrames(15.1), // 469
    subtitle:
      "Vector Database হলো একটি Specialized Database System, যেখানে Data-কে Numerical Vector বা Embedding হিসেবে Store, Index এবং Retrieve করা হয়। এটি শুধু Keyword নয়, বরং Data-এর Semantic Similarity বুঝে Search করতে সাহায্য করে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "Vector Database হলো একটি Specialized Database System,",
      },
      {
        startRatio: 0.28,
        text: "যেখানে Data-কে Numerical Vector বা Embedding হিসেবে Store, Index এবং Retrieve করা হয়।",
      },
      {
        startRatio: 0.62,
        text: "এটি শুধু Keyword নয়, বরং Data-এর Semantic Similarity বুঝে Search করে।",
      },
    ],
  },
  {
    id: "scene3",
    number: 3,
    title: "Vectors · Numerical Representation",
    audioFile: `${AUDIO_BASE}/scene_03_educational_scene_3.wav`,
    voiceSec: 11.63,
    sceneFrames: toFrames(11.63), // 364
    subtitle:
      "কিন্তু Vector আসলে কী? Vector হলো একাধিক Numerical Value-এর একটি Collection। Embedding Model আমাদের Text, Image অথবা Audio-কে এই Numerical Representation-এ Convert করতে পারে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "কিন্তু Vector আসলে কী? Vector হলো একাধিক Numerical Value-এর একটি Collection।",
      },
      {
        startRatio: 0.48,
        text: "Embedding Model আমাদের Text, Image অথবা Audio-কে",
      },
      {
        startRatio: 0.75,
        text: "এই Numerical Representation-এ Convert করতে পারে।",
      },
    ],
  },
  {
    id: "scene4",
    number: 4,
    title: "Demo · Meaning Over Keywords",
    audioFile: `${AUDIO_BASE}/scene_04_analytical_scene_4.wav`,
    voiceSec: 15.53,
    sceneFrames: toFrames(15.53), // 481
    subtitle:
      "ধরো, একটি বাক্য হলো I Love Programming। Embedding Model এই বাক্যটিকে একটি Vector-এ Convert করবে। আবার I Enjoy Coding বাক্যটিও একটি Vector তৈরি করবে। দুটি Vector-এর মধ্যে Similarity Calculate করে তাদের অর্থের মিল বোঝা যায়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "ধরো, একটি বাক্য হলো I Love Programming।",
      },
      {
        startRatio: 0.24,
        text: "Embedding Model এই বাক্যটিকে একটি Vector-এ Convert করবে।",
      },
      {
        startRatio: 0.5,
        text: "আবার I Enjoy Coding বাক্যটিও একটি Vector তৈরি করবে।",
      },
      {
        startRatio: 0.74,
        text: "দুটি Vector-এর Similarity Calculate করে তাদের অর্থের মিল বোঝা যায়।",
      },
    ],
  },
  {
    id: "scene5",
    number: 5,
    title: "Math · Similarity Metrics",
    audioFile: `${AUDIO_BASE}/scene_05_explanatory_scene_5.wav`,
    voiceSec: 13.39,
    sceneFrames: toFrames(13.39), // 417
    subtitle:
      "Vector Database Similarity Search ব্যবহার করে Query-এর কাছাকাছি Vector খুঁজে বের করে। এখানে Cosine Similarity, Euclidean Distance এবং Dot Product-এর মতো Mathematical Technique ব্যবহার করা হয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "Vector Database Similarity Search ব্যবহার করে Query-এর কাছাকাছি Vector খুঁজে বের করে।",
      },
      {
        startRatio: 0.45,
        text: "এখানে Cosine Similarity, Euclidean Distance এবং Dot Product-এর মতো",
      },
      {
        startRatio: 0.76,
        text: "Mathematical Technique ব্যবহার করা হয়।",
      },
    ],
  },
  {
    id: "scene6",
    number: 6,
    title: "Indexing · ANN, HNSW & IVF",
    audioFile: `${AUDIO_BASE}/scene_06_analytical_scene_6.wav`,
    voiceSec: 13.46,
    sceneFrames: toFrames(13.46), // 419
    subtitle:
      "বড় Dataset-এ দ্রুত Search করার জন্য Vector Database ANN বা Approximate Nearest Neighbor ব্যবহার করতে পারে। HNSW এবং IVF হলো জনপ্রিয় Indexing Technique, যা Search Performance উন্নত করতে সাহায্য করে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "বড় Dataset-এ দ্রুত Search করার জন্য Vector Database ANN ব্যবহার করতে পারে।",
      },
      {
        startRatio: 0.48,
        text: "HNSW এবং IVF হলো জনপ্রিয় Indexing Technique,",
      },
      {
        startRatio: 0.76,
        text: "যা Search Performance উন্নত করতে সাহায্য করে।",
      },
    ],
  },
  {
    id: "scene7",
    number: 7,
    title: "Ecosystem · Pinecone, Chroma, Qdrant, Weaviate",
    audioFile: `${AUDIO_BASE}/scene_07_engaging_scene_7.wav`,
    voiceSec: 13.09,
    sceneFrames: toFrames(13.09), // 408
    subtitle:
      "বর্তমানে Pinecone, Chroma, Qdrant এবং Weaviate-এর মতো Technology Vector Search-এর জন্য ব্যবহার করা হচ্ছে। এগুলো দিয়ে Semantic Search, Recommendation System এবং AI-powered Application তৈরি করা যায়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "বর্তমানে Pinecone, Chroma, Qdrant এবং Weaviate-এর মতো Technology",
      },
      {
        startRatio: 0.36,
        text: "Vector Search-এর জন্য ব্যবহার করা হচ্ছে।",
      },
      {
        startRatio: 0.58,
        text: "এগুলো দিয়ে Semantic Search, Recommendation System ও AI Application তৈরি করা যায়।",
      },
    ],
  },
  {
    id: "scene8",
    number: 8,
    title: "Architecture · RAG Pipeline",
    audioFile: `${AUDIO_BASE}/scene_08_inspirational_scene_8.wav`,
    voiceSec: 14.18,
    sceneFrames: toFrames(14.18), // 441
    subtitle:
      "বিশেষ করে RAG Application-এ Vector Database অত্যন্ত গুরুত্বপূর্ণ। প্রথমে Document থেকে Embedding তৈরি হয়, তারপর Vector Database-এ Store হয়। User প্রশ্ন করলে Relevant Information Retrieve করে LLM-কে দেওয়া হয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "বিশেষ করে RAG Application-এ Vector Database অত্যন্ত গুরুত্বপূর্ণ।",
      },
      {
        startRatio: 0.32,
        text: "প্রথমে Document থেকে Embedding তৈরি হয়, তারপর Vector Database-এ Store হয়।",
      },
      {
        startRatio: 0.66,
        text: "User প্রশ্ন করলে Relevant Information Retrieve করে LLM-কে দেওয়া হয়।",
      },
    ],
  },
  {
    id: "scene9",
    number: 9,
    title: "AI Engineer · Core Mastery",
    audioFile: `${AUDIO_BASE}/scene_09_energetic_scene_9.wav`,
    voiceSec: 12.78,
    sceneFrames: toFrames(12.78), // 399
    subtitle:
      "একজন AI Engineer হিসেবে তোমার Vector, Embedding, Similarity Search এবং Indexing সম্পর্কে পরিষ্কার ধারণা থাকা প্রয়োজন। আমাদের পরবর্তী লক্ষ্য হলো একটি Real-world Semantic Search Engine তৈরি করা।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "একজন AI Engineer হিসেবে তোমার Vector, Embedding,",
      },
      {
        startRatio: 0.32,
        text: "Similarity Search এবং Indexing সম্পর্কে পরিষ্কার ধারণা থাকা প্রয়োজন।",
      },
      {
        startRatio: 0.64,
        text: "আমাদের পরবর্তী লক্ষ্য হলো একটি Real-world Semantic Search Engine তৈরি করা।",
      },
    ],
  },
  {
    id: "scene10",
    number: 10,
    title: "Outro · Join the AI Engineering Journey",
    audioFile: `${AUDIO_BASE}/scene_10_inspirational_scene_10.wav`,
    voiceSec: 9.8,
    sceneFrames: toFrames(9.8), // 309
    subtitle:
      "এভাবেই আমরা Step by Step AI Engineering শিখব এবং বাস্তব Project তৈরি করব। তুমি কি AI Engineer হতে চাও? তাহলে Learning Journey-তে যুক্ত থাকো!",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এভাবেই আমরা Step by Step AI Engineering শিখব এবং বাস্তব Project তৈরি করব।",
      },
      {
        startRatio: 0.52,
        text: "তুমি কি AI Engineer হতে চাও? তাহলে Learning Journey-তে যুক্ত থাকো!",
      },
    ],
  },
] as const;

export const getVdbScene = (id: VdbSceneId): VdbSceneMeta => {
  const found = VDB_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 16 scene: ${id}`);
  }
  return found;
};

export const VDB_SCENE_STARTS: Record<VdbSceneId, number> = (() => {
  const map = {} as Record<VdbSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < VDB_SCENES.length; i++) {
    const s = VDB_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - VDB_TRANSITION_FRAMES;
  }
  return map;
})();

export const VDB_TOTAL_FRAMES =
  VDB_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (VDB_SCENES.length - 1) * VDB_TRANSITION_FRAMES;
