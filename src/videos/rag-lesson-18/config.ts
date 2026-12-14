import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", { weights: ["600", "700"], subsets: ["bengali", "latin"] });
const { fontFamily: inter } = loadInter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const RAG_BANGLA = `${hind}, ${inter}, sans-serif`;
export const RAG_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const RAG_MONO = `${mono}, monospace`;

export const RAG_FPS = 30;
export const RAG_WIDTH = 1080;
export const RAG_HEIGHT = 1920;
export const RAG_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const RAG_AUDIO = "AI video audio/lesson 18(Rag)/full_narration_merged_all_scenes.wav";

export const ragLesson18Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type RagLesson18Props = z.infer<typeof ragLesson18Schema>;

// "Knowledge Library" palette
export const C = {
  bg: "#070B1A",
  bg2: "#0E1530",
  card: "rgba(16, 24, 52, 0.85)",
  border: "rgba(255,255,255,0.16)",
  text: "#F1F5FF",
  muted: "#93A0C4",
  amber: "#FBBF24",
  amberDeep: "#F59E0B",
  cyan: "#22D3EE",
  violet: "#A78BFA",
  green: "#34D399",
  red: "#FB7185",
} as const;

export type Cue = { text: string; weight: number };
export type RagScene = { id: number; startSec: number; endSec: number; cues: string[] };

// Timings from narration_subtitles.srt
export const RAG_SCENES: RagScene[] = [
  { id: 1, startSec: 0, endSec: 15, cues: [
    "ধরো, তুমি একটি AI Chatbot-কে প্রশ্ন করলে, তোমার নিজের Company-এর Private Documentation থেকে সে কি সঠিক উত্তর দিতে পারবে?",
    "সাধারণ LLM-এর পক্ষে এটি সবসময় সম্ভব নয়।",
    "আর এই সমস্যার একটি গুরুত্বপূর্ণ সমাধান হলো RAG।" ] },
  { id: 2, startSec: 15, endSec: 32, cues: [
    "RAG-এর পূর্ণরূপ হলো Retrieval-Augmented Generation।",
    "এটি এমন একটি AI Architecture, যেখানে Information Retrieval এবং Language Generation একসঙ্গে কাজ করে।",
    "প্রথমে প্রয়োজনীয় তথ্য খুঁজে বের করা হয়, তারপর LLM সেই তথ্য ব্যবহার করে উত্তর তৈরি করে।" ] },
  { id: 3, startSec: 32, endSec: 46, cues: [
    "RAG-এর প্রথম ধাপ হলো Indexing Pipeline।",
    "এখানে আমরা PDF, Website অথবা Database থেকে Data সংগ্রহ করি।",
    "এরপর Document Processing এবং Chunking-এর মাধ্যমে বড় Document-কে ছোট ছোট Text Segment-এ ভাগ করি।" ] },
  { id: 4, startSec: 46, endSec: 60, cues: [
    "এরপর প্রতিটি Chunk-কে Embedding Model ব্যবহার করে Numerical Vector-এ Convert করা হয়।",
    "এই Vector-গুলো Vector Database-এ Store করা হয়।",
    "ফলে পরবর্তীতে Semantic Similarity ব্যবহার করে Relevant Information খুঁজে পাওয়া যায়।" ] },
  { id: 5, startSec: 60, endSec: 71, cues: [
    "এবার User যখন কোনো প্রশ্ন করে, তখন প্রশ্নটিকেও Embedding-এ Convert করা হয়।",
    "এরপর Vector Database থেকে সবচেয়ে Relevant Chunk Retrieve করা হয়।",
    "এই প্রক্রিয়াকে বলা হয় Retrieval।" ] },
  { id: 6, startSec: 71, endSec: 86, cues: [
    "এবার Retrieved Information বা Context, User Question-এর সঙ্গে LLM-কে দেওয়া হয়।",
    "LLM সেই Context ব্যবহার করে একটি Relevant Answer তৈরি করে।",
    "এভাবেই RAG External Knowledge-এর ভিত্তিতে উত্তর দিতে সাহায্য করে।" ] },
  { id: 7, startSec: 86, endSec: 98, cues: [
    "একজন AI Engineer হিসেবে তুমি LangChain, LlamaIndex, ChromaDB, Pinecone এবং PostgreSQL with pgvector-এর মতো Technology ব্যবহার করে RAG Application তৈরি করতে পারো।" ] },
  { id: 8, startSec: 98, endSec: 115, cues: [
    "RAG ব্যবহার করে আমরা PDF Chatbot, Company Knowledge Assistant, Customer Support Bot এবং Documentation Assistant তৈরি করতে পারি।",
    "তবে মনে রাখবে, RAG Hallucination পুরোপুরি বন্ধ করে না।",
    "তাই Retrieval এবং Answer Quality অবশ্যই Evaluate করতে হবে।" ] },
  { id: 9, startSec: 115, endSec: 126, cues: [
    "এখন তোমার জন্য একটি Challenge।",
    "Python, FastAPI এবং ChromaDB ব্যবহার করে নিজের একটি PDF Question Answering System তৈরি করো।",
    "তুমি কি এই Project তৈরি করতে পারবে? কমেন্টে জানাও।" ] },
];

export const RAG_TOTAL_FRAMES = RAG_SCENES[RAG_SCENES.length - 1].endSec * RAG_FPS;
export const sceneFrom = (id: number) => RAG_SCENES[id - 1].startSec * RAG_FPS;
export const sceneDur = (id: number) => (RAG_SCENES[id - 1].endSec - RAG_SCENES[id - 1].startSec) * RAG_FPS;
