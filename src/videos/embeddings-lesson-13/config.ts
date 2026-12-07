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

export const EMB_DISPLAY = `${spaceGrotesk}, sans-serif`;
export const EMB_MONO = `${jetBrainsMono}, monospace`;

export const EMB_FPS = 30;
export const EMB_WIDTH = 1080;
export const EMB_HEIGHT = 1920;
export const EMB_LEAD_SEC = 0.2;
export const EMB_TAIL_SEC = 0.3;
export const EMB_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const EMB_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const embeddingsLesson13Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(false),
});

export type EmbeddingsLesson13Props = z.infer<typeof embeddingsLesson13Schema>;

export const EMB_LESSON_13_DEFAULT_PROPS: EmbeddingsLesson13Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: false,
};

// "Latent Space Observatory" Palette:
// Deep Space Obsidian + Electric Violet (Embeddings Core / Latent Space)
// + Holographic Cyan (Numerical Vectors / Cosine Geometry)
// + Royal Gold (King & Queen Semantic Anchors)
// + Neon Emerald (High Similarity / RAG Retrieval Hit)
// + Coral Rose (Distant Outlier / Apple Contrast)
export const EMB_C = {
  bg: "#030614",
  bgDeep: "#070D24",
  slate: "#0F172A",
  card: "rgba(9, 14, 34, 0.90)",
  glass: "rgba(13, 20, 46, 0.78)",

  violet: "#8B5CF6",
  violetBright: "#C4B5FD",
  violetDeep: "#5B21B6",
  violetGlow: "rgba(139, 92, 246, 0.44)",

  cyan: "#06B6D4",
  cyanBright: "#67E8F9",
  cyanDeep: "#0E7490",
  cyanGlow: "rgba(6, 182, 212, 0.42)",

  gold: "#F59E0B",
  goldBright: "#FCD34D",
  goldDeep: "#B45309",
  goldGlow: "rgba(245, 158, 11, 0.42)",

  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldGlow: "rgba(16, 185, 129, 0.42)",

  rose: "#F43F5E",
  roseBright: "#FDA4AF",
  roseDeep: "#BE123C",
  roseGlow: "rgba(244, 63, 94, 0.42)",

  indigo: "#6366F1",
  indigoBright: "#A5B4FC",
  indigoGlow: "rgba(99, 102, 241, 0.38)",

  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#7C93B8",
  borderSubtle: "rgba(148, 163, 184, 0.18)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 13(Embaddings)";

export type EmbSceneId =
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

export type EmbSceneMeta = {
  readonly id: EmbSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + EMB_LEAD_SEC + EMB_TAIL_SEC) * EMB_FPS);

export const EMB_SCENES: readonly EmbSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · How Does AI Understand Meaning?",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 11.11,
    sceneFrames: toFrames(11.11), // 349
    subtitle:
      "ধরো, তুমি AI-কে বললে, I love programming। এখন প্রশ্ন হলো, Computer কীভাবে এই বাক্যের Meaning বুঝবে? এখানেই আসে Embeddings-এর ধারণা।",
  },
  {
    id: "scene2",
    number: 2,
    title: "Concept · Data to Numerical Vectors",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 14.1,
    sceneFrames: toFrames(14.1), // 438
    subtitle:
      "Embedding হলো এমন একটি পদ্ধতি, যার মাধ্যমে Text, Image কিংবা অন্য Data-কে Numerical Vector-এ রূপান্তর করা হয়। এই Vector-এর মাধ্যমে Machine Data-এর Semantic Relationship বা অর্থগত সম্পর্ক বুঝতে পারে।",
  },
  {
    id: "scene3",
    number: 3,
    title: "Example · King, Queen & Apple Vectors",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 16.93,
    sceneFrames: toFrames(16.93), // 523
    subtitle:
      "ধরো, আমাদের কাছে King, Queen এবং Apple এই তিনটি শব্দ রয়েছে। একটি Embedding Model প্রতিটি শব্দকে আলাদা Numerical Vector-এ রূপান্তর করবে। যেমন Zero Point Eight Two, Zero Point Two One, Zero Point Six Five। এগুলো শুধু উদাহরণ।",
  },
  {
    id: "scene4",
    number: 4,
    title: "Vector Space · Semantic Proximity Map",
    audioFile: `${AUDIO_BASE}/scene_04_educational_scene_4.wav`,
    voiceSec: 14.33,
    sceneFrames: toFrames(14.33), // 445
    subtitle:
      "এখন মজার বিষয় হলো, King এবং Queen-এর মধ্যে Semantic Relationship রয়েছে। তাই একটি উপযুক্ত Embedding Model সাধারণত তাদের Vector-কে কাছাকাছি অবস্থানে রাখবে। কিন্তু Apple-এর Vector তুলনামূলক দূরে থাকতে পারে।",
  },
  {
    id: "scene5",
    number: 5,
    title: "Anatomy · Vector Dimensions",
    audioFile: `${AUDIO_BASE}/scene_05_explanatory_scene_5.wav`,
    voiceSec: 13.59,
    sceneFrames: toFrames(13.59), // 423
    subtitle:
      "একটি Vector-এর মধ্যে যতগুলো Numerical Value থাকে, সেটিকে বলা হয় Vector Dimension। যেমন চারটি Value থাকলে তার Dimension হবে Four। বিভিন্ন Embedding Model বিভিন্ন Dimension-এর Vector তৈরি করতে পারে।",
  },
  {
    id: "scene6",
    number: 6,
    title: "Math · Cosine Similarity",
    audioFile: `${AUDIO_BASE}/scene_06_analytical_scene_6.wav`,
    voiceSec: 11.13,
    sceneFrames: toFrames(11.13), // 349
    subtitle:
      "দুটি Vector-এর মধ্যে কতটা Similarity রয়েছে, তা পরিমাপ করার জন্য Cosine Similarity ব্যবহার করা হয়। এর মাধ্যমে আমরা বুঝতে পারি দুটি Text-এর Meaning কতটা কাছাকাছি।",
  },
  {
    id: "scene7",
    number: 7,
    title: "Applications · Where Embeddings Shine",
    audioFile: `${AUDIO_BASE}/scene_07_engaging_scene_7.wav`,
    voiceSec: 13.74,
    sceneFrames: toFrames(13.74), // 428
    subtitle:
      "Embeddings ব্যবহার করা হয় Semantic Search, Recommendation System, Image Recognition এবং Document Retrieval-এর মতো গুরুত্বপূর্ণ কাজে। বিশেষ করে RAG Application তৈরিতে Embeddings অত্যন্ত গুরুত্বপূর্ণ।",
  },
  {
    id: "scene8",
    number: 8,
    title: "Architecture · Inside a RAG System",
    audioFile: `${AUDIO_BASE}/scene_08_explanatory_scene_8.wav`,
    voiceSec: 14.32,
    sceneFrames: toFrames(14.32), // 445
    subtitle:
      "RAG System-এ প্রথমে Documents-কে ছোট ছোট Chunk-এ ভাগ করা হয়। এরপর প্রতিটি Chunk-এর Embedding তৈরি করে Vector Database-এ Store করা হয়। User প্রশ্ন করলে তার Embedding তৈরি করে Relevant Information খুঁজে বের করা হয়।",
  },
  {
    id: "scene9",
    number: 9,
    title: "AI Engineer · Beyond embed()",
    audioFile: `${AUDIO_BASE}/scene_09_inspirational_scene_9.wav`,
    voiceSec: 13.0,
    sceneFrames: toFrames(13.0), // 405
    subtitle:
      "একজন AI Engineer হিসেবে শুধু Embedding Generate করতে জানলেই হবে না। তোমাকে Vector Database, Indexing এবং Similarity Search-ও শিখতে হবে। কারণ এই Concept-গুলো দিয়েই তৈরি হয় Real-world AI Application।",
  },
  {
    id: "scene10",
    number: 10,
    title: "Outro · Next Up: Vector Database",
    audioFile: `${AUDIO_BASE}/scene_10_energetic_scene_10.wav`,
    voiceSec: 10.69,
    sceneFrames: toFrames(10.69), // 336
    subtitle:
      "আজকের মতো আমরা শিখলাম Embeddings কী এবং কীভাবে কাজ করে। পরবর্তী পর্বে আমরা শিখব Vector Database। AI Engineering শেখার এই Journey-তে যুক্ত থাকতে Follow করতে ভুলবে না।",
  },
] as const;

export const getEmbScene = (id: EmbSceneId): EmbSceneMeta => {
  const found = EMB_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 13 scene: ${id}`);
  }
  return found;
};

export const EMB_SCENE_STARTS: Record<EmbSceneId, number> = (() => {
  const map = {} as Record<EmbSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < EMB_SCENES.length; i++) {
    const s = EMB_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - EMB_TRANSITION_FRAMES;
  }
  return map;
})();

export const EMB_TOTAL_FRAMES =
  EMB_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (EMB_SCENES.length - 1) * EMB_TRANSITION_FRAMES;
