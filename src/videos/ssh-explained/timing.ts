/**
 * Single source of truth for all scene durations, voiceover WAV paths,
 * phrase-synced Bangla subtitles (exact narration from public/ssh/scenes_manifest.json),
 * and frame-accurate animation cues at 60 FPS.
 *
 * Audio durations measured directly from WAV PCM headers:
 *   Scene 01: 19.490s   Scene 06: 22.830s
 *   Scene 02: 16.920s   Scene 07: 26.810s
 *   Scene 03: 18.310s   Scene 08: 19.480s
 *   Scene 04: 18.510s   Scene 09: 14.260s
 *   Scene 05: 21.530s   Scene 10: 20.970s
 */

export const SSH_FPS = 60;

/** Overlap frames between adjacent scenes in <TransitionSeries> (0.40s @ 60fps) */
export const SSH_TRANSITION_FRAMES = 24;

export const secToFrames = (seconds: number): number => Math.round(seconds * SSH_FPS);

export const SSH_SFX = {
  whoosh: "audio/sfx/whoosh.wav",
  pop: "audio/sfx/pop.wav",
  chime: "audio/sfx/chime.wav",
  click: "audio/sfx/click.wav",
  riser: "audio/sfx/riser.wav",
} as const;

export interface TimedPhrase {
  /** Start time in seconds relative to the scene's audio start */
  startSec: number;
  /** End time in seconds relative to the scene's audio start */
  endSec: number;
  /** Exact Bangla narration segment (never rewritten or shortened) */
  text: string;
}

export interface SshSceneMeta {
  id: number;
  key: SshSceneKey;
  label: string;
  chapterTitle: string;
  audioFile: string;
  /** Measured exact WAV duration in seconds */
  audioDurationSec: number;
  /** Delay before audio starts inside this scene (0 for scene 1, 0.35s for scenes 2-10 so transitions never overlap voice) */
  audioOffsetSec: number;
  /** Total scene sequence duration in seconds (always >= audioOffsetSec + audioDurationSec + 0.50s) */
  durationSec: number;
  durationFrames: number;
  narration: string;
  phrases: readonly TimedPhrase[];
}

export type SshSceneKey =
  | "scene01"
  | "scene02"
  | "scene03"
  | "scene04"
  | "scene05"
  | "scene06"
  | "scene07"
  | "scene08"
  | "scene09"
  | "scene10";

const makeScene = (
  data: Omit<SshSceneMeta, "durationSec" | "durationFrames"> & {
    tailSec?: number;
  },
): SshSceneMeta => {
  const tail = data.tailSec ?? 0.55;
  const durationSec = Number((data.audioOffsetSec + data.audioDurationSec + tail).toFixed(2));
  return {
    id: data.id,
    key: data.key,
    label: data.label,
    chapterTitle: data.chapterTitle,
    audioFile: data.audioFile,
    audioDurationSec: data.audioDurationSec,
    audioOffsetSec: data.audioOffsetSec,
    durationSec,
    durationFrames: Math.ceil(durationSec * SSH_FPS),
    narration: data.narration,
    phrases: data.phrases,
  };
};

export const SSH_SCENES: readonly SshSceneMeta[] = [
  makeScene({
    id: 1,
    key: "scene01",
    label: "01 The Problem",
    chapterTitle: "THE PROBLEM",
    audioFile: "ssh/scene_01_suspenseful_and_dramatic_scene_1.wav",
    audioDurationSec: 19.49,
    audioOffsetSec: 0.0,
    tailSec: 0.65,
    narration:
      "সারাদিনের কাজ শেষ করে ঘুমাতে যাবে একজন Developer। ঠিক তখনই ফোনে একটা Notification! তার Website আর কাজ করছে না। অথচ Website-এর Server রয়েছে হাজার মাইল দূরে। এখন? এই রাতেই কি তাকে Server-এর কাছে ছুটে যেতে হবে?",
    phrases: [
      { startSec: 0.0, endSec: 4.3, text: "সারাদিনের কাজ শেষ করে ঘুমাতে যাবে একজন Developer।" },
      { startSec: 4.3, endSec: 8.1, text: "ঠিক তখনই ফোনে একটা Notification!" },
      { startSec: 8.1, endSec: 11.0, text: "তার Website আর কাজ করছে না।" },
      { startSec: 11.0, endSec: 15.2, text: "অথচ Website-এর Server রয়েছে হাজার মাইল দূরে।" },
      {
        startSec: 15.2,
        endSec: 19.6,
        text: "এখন? এই রাতেই কি তাকে Server-এর কাছে ছুটে যেতে হবে?",
      },
    ],
  }),
  makeScene({
    id: 2,
    key: "scene02",
    label: "02 Remote Control",
    chapterTitle: "REMOTE ACCESS",
    audioFile: "ssh/scene_02_tense_and_curious_scene_2.wav",
    audioDurationSec: 16.92,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "না! তাকে কোথাও যেতে হবে না। নিজের Laptop সামনে রেখেই সে দূরের সেই Server-এ প্রবেশ করতে পারবে। Server-এর সামনে না দাঁড়িয়েও, নিজের ঘরে বসেই পুরো Server Control করা সম্ভব। কিন্তু কীভাবে?",
    phrases: [
      { startSec: 0.0, endSec: 3.1, text: "না! তাকে কোথাও যেতে হবে না।" },
      {
        startSec: 3.1,
        endSec: 8.6,
        text: "নিজের Laptop সামনে রেখেই সে দূরের সেই Server-এ প্রবেশ করতে পারবে।",
      },
      {
        startSec: 8.6,
        endSec: 15.3,
        text: "Server-এর সামনে না দাঁড়িয়েও, নিজের ঘরে বসেই পুরো Server Control করা সম্ভব।",
      },
      { startSec: 15.3, endSec: 17.0, text: "কিন্তু কীভাবে?" },
    ],
  }),
  makeScene({
    id: 3,
    key: "scene03",
    label: "03 SSH & Secure Channel",
    chapterTitle: "SECURE SHELL",
    audioFile: "ssh/scene_03_mysterious_reveal_scene_3.wav",
    audioDurationSec: 18.31,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "এই অদৃশ্য Connection-এর নাম SSH। যার পূর্ণরূপ Secure Shell। এটি এমন একটি Network Protocol, যার সাহায্যে Internet-এর মাধ্যমে নিরাপদে Remote Computer বা Server-এর সঙ্গে Connect হওয়া যায়।",
    phrases: [
      { startSec: 0.0, endSec: 2.55, text: "এই অদৃশ্য Connection-এর নাম SSH।" },
      { startSec: 2.55, endSec: 4.5, text: "যার পূর্ণরূপ Secure Shell।" },
      { startSec: 4.5, endSec: 7.45, text: "এটি এমন একটি Network Protocol," },
      {
        startSec: 7.45,
        endSec: 18.35,
        text: "যার সাহায্যে Internet-এর মাধ্যমে নিরাপদে Remote Computer বা Server-এর সঙ্গে Connect হওয়া যায়।",
      },
    ],
  }),
  makeScene({
    id: 4,
    key: "scene04",
    label: "04 Client Server Architecture",
    chapterTitle: "CLIENT · SERVER",
    audioFile: "ssh/scene_04_explanatory_and_engaging_scene_4.wav",
    audioDurationSec: 18.51,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "চলো, এর পেছনের গল্পটা বুঝি। তোমার Laptop হলো SSH Client। আর দূরের Computer-টি হলো SSH Server। তুমি যখন Connection Request পাঠাও, Server প্রথমে তোমার পরিচয় যাচাই করে। Authentication সফল হলেই তৈরি হয় একটি Secure Connection।",
    phrases: [
      { startSec: 0.0, endSec: 2.75, text: "চলো, এর পেছনের গল্পটা বুঝি।" },
      { startSec: 2.75, endSec: 5.5, text: "তোমার Laptop হলো SSH Client।" },
      { startSec: 5.5, endSec: 8.8, text: "আর দূরের Computer-টি হলো SSH Server।" },
      { startSec: 8.8, endSec: 11.2, text: "তুমি যখন Connection Request পাঠাও," },
      { startSec: 11.2, endSec: 13.75, text: "Server প্রথমে তোমার পরিচয় যাচাই করে।" },
      {
        startSec: 13.75,
        endSec: 18.55,
        text: "Authentication সফল হলেই তৈরি হয় একটি Secure Connection।",
      },
    ],
  }),
  makeScene({
    id: 5,
    key: "scene05",
    label: "05 Encryption & Port 22",
    chapterTitle: "ENCRYPTION",
    audioFile: "ssh/scene_05_intriguing_and_technical_scene_5.wav",
    audioDurationSec: 21.53,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "কিন্তু Internet-এর মতো উন্মুক্ত Network দিয়ে Data পাঠালে অন্য কেউ যদি সেটি ধরে ফেলে? এখানেই SSH-এর আসল শক্তি। এটি Data Encrypted করে আদান-প্রদান করে। ফলে মাঝপথে কেউ Data Intercept করলেও সহজে তার অর্থ বুঝতে পারে না। আর SSH-এর Default Port হলো 22।",
    phrases: [
      {
        startSec: 0.0,
        endSec: 6.3,
        text: "কিন্তু Internet-এর মতো উন্মুক্ত Network দিয়ে Data পাঠালে অন্য কেউ যদি সেটি ধরে ফেলে?",
      },
      { startSec: 6.3, endSec: 9.5, text: "এখানেই SSH-এর আসল শক্তি।" },
      { startSec: 9.5, endSec: 12.6, text: "এটি Data Encrypted করে আদান-প্রদান করে।" },
      {
        startSec: 12.6,
        endSec: 17.7,
        text: "ফলে মাঝপথে কেউ Data Intercept করলেও সহজে তার অর্থ বুঝতে পারে না।",
      },
      { startSec: 17.7, endSec: 21.6, text: "আর SSH-এর Default Port হলো 22।" },
    ],
  }),
  makeScene({
    id: 6,
    key: "scene06",
    label: "06 Authentication",
    chapterTitle: "AUTHENTICATION",
    audioFile: "ssh/scene_06_educational_and_clear_scene_6.wav",
    audioDurationSec: 22.83,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "তবে Server কীভাবে বুঝবে, তুমি সত্যিই সেই Developer? এর জন্য রয়েছে Authentication। তুমি Password দিয়ে Login করতে পারো। আবার SSH Key ব্যবহার করতে পারো। এখানে Public Key Server-এ থাকে, আর Private Key তোমার কাছে নিরাপদে থাকে। Private Key দিয়ে তৈরি Signature যাচাই করেই Server তোমার পরিচয় নিশ্চিত করে।",
    phrases: [
      { startSec: 0.0, endSec: 3.55, text: "তবে Server কীভাবে বুঝবে, তুমি সত্যিই সেই Developer?" },
      { startSec: 3.55, endSec: 6.35, text: "এর জন্য রয়েছে Authentication।" },
      { startSec: 6.35, endSec: 8.75, text: "তুমি Password দিয়ে Login করতে পারো।" },
      { startSec: 8.75, endSec: 11.45, text: "আবার SSH Key ব্যবহার করতে পারো।" },
      {
        startSec: 11.45,
        endSec: 14.3,
        text: "এখানে Public Key Server-এ থাকে,",
      },
      {
        startSec: 14.3,
        endSec: 17.4,
        text: "আর Private Key তোমার কাছে নিরাপদে থাকে।",
      },
      {
        startSec: 17.4,
        endSec: 22.85,
        text: "Private Key দিয়ে তৈরি Signature যাচাই করেই Server তোমার পরিচয় নিশ্চিত করে।",
      },
    ],
  }),
  makeScene({
    id: 7,
    key: "scene07",
    label: "07 Practical SSH Demo",
    chapterTitle: "LIVE TERMINAL",
    audioFile: "ssh/scene_07_practical_and_exciting_scene_7.wav",
    audioDurationSec: 26.81,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "এবার নিজের Laptop-এ ফিরে আসি। Terminal Open করো। এবার লিখো, ssh user at 192 dot 168 dot 1 dot 100। Enter চাপো। Authentication সফল হলে তুমি চলে যাবে Remote Server-এর Terminal-এ। এবার whoami, pwd কিংবা ls-এর মতো Command চালিয়ে Server-এর তথ্য দেখতে এবং কাজ করতে পারবে।",
    phrases: [
      { startSec: 0.0, endSec: 2.2, text: "এবার নিজের Laptop-এ ফিরে আসি।" },
      { startSec: 2.2, endSec: 3.65, text: "Terminal Open করো।" },
      { startSec: 3.65, endSec: 12.2, text: "এবার লিখো, ssh user@192.168.1.100।" },
      { startSec: 12.2, endSec: 13.7, text: "Enter চাপো।" },
      {
        startSec: 13.7,
        endSec: 18.5,
        text: "Authentication সফল হলে তুমি চলে যাবে Remote Server-এর Terminal-এ।",
      },
      {
        startSec: 18.5,
        endSec: 26.85,
        text: "এবার whoami, pwd কিংবা ls-এর মতো Command চালিয়ে Server-এর তথ্য দেখতে এবং কাজ করতে পারবে।",
      },
    ],
  }),
  makeScene({
    id: 8,
    key: "scene08",
    label: "08 Developer Use Cases",
    chapterTitle: "USE CASES",
    audioFile: "ssh/scene_08_energetic_and_inspiring_scene_8.wav",
    audioDurationSec: 19.48,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "এভাবেই একজন Developer Linux Server Manage করতে পারে, Node.js Application Deploy করতে পারে, Git Repository Access করতে পারে এবং Remote Server-এর বিভিন্ন কাজ সম্পন্ন করতে পারে। প্রতিদিনের Backend Development এবং DevOps-এর কাজে SSH একটি অত্যন্ত গুরুত্বপূর্ণ Tool।",
    phrases: [
      { startSec: 0.0, endSec: 3.75, text: "এভাবেই একজন Developer Linux Server Manage করতে পারে," },
      { startSec: 3.75, endSec: 6.6, text: "Node.js Application Deploy করতে পারে," },
      { startSec: 6.6, endSec: 9.05, text: "Git Repository Access করতে পারে" },
      {
        startSec: 9.05,
        endSec: 12.75,
        text: "এবং Remote Server-এর বিভিন্ন কাজ সম্পন্ন করতে পারে।",
      },
      {
        startSec: 12.75,
        endSec: 19.5,
        text: "প্রতিদিনের Backend Development এবং DevOps-এর কাজে SSH একটি অত্যন্ত গুরুত্বপূর্ণ Tool।",
      },
    ],
  }),
  makeScene({
    id: 9,
    key: "scene09",
    label: "09 Security",
    chapterTitle: "SECURITY",
    audioFile: "ssh/scene_09_serious_and_responsible_scene_9.wav",
    audioDurationSec: 14.26,
    audioOffsetSec: 0.35,
    tailSec: 0.55,
    narration:
      "তবে মনে রেখো, ক্ষমতার সঙ্গে দায়িত্বও আসে। নিজের Private Key কখনো অন্যের সঙ্গে Share করবে না। Strong Authentication ব্যবহার করবে এবং Server-এর Access Permission সঠিকভাবে Configure করবে।",
    phrases: [
      { startSec: 0.0, endSec: 3.9, text: "তবে মনে রেখো, ক্ষমতার সঙ্গে দায়িত্বও আসে।" },
      { startSec: 3.9, endSec: 7.9, text: "নিজের Private Key কখনো অন্যের সঙ্গে Share করবে না।" },
      {
        startSec: 7.9,
        endSec: 14.3,
        text: "Strong Authentication ব্যবহার করবে এবং Server-এর Access Permission সঠিকভাবে Configure করবে।",
      },
    ],
  }),
  makeScene({
    id: 10,
    key: "scene10",
    label: "10 Conclusion",
    chapterTitle: "THE POWER OF SSH",
    audioFile: "ssh/scene_10_powerful_and_inspirational_scene_10.wav",
    audioDurationSec: 20.97,
    audioOffsetSec: 0.35,
    tailSec: 2.15,
    narration:
      "ফোনের সেই Notification-এর কথা মনে আছে? এবার Developer তার ঘরে বসেই Server-এ প্রবেশ করল, সমস্যা খুঁজে বের করল এবং Website আবার সচল করল। এটাই SSH-এর শক্তি। দূরত্ব এখানে কোনো বাধা নয়। তুমি যদি একজন Developer হতে চাও, SSH শেখা শুরু করো আজ থেকেই।",
    phrases: [
      { startSec: 0.0, endSec: 2.45, text: "ফোনের সেই Notification-এর কথা মনে আছে?" },
      { startSec: 2.45, endSec: 6.5, text: "এবার Developer তার ঘরে বসেই Server-এ প্রবেশ করল," },
      { startSec: 6.5, endSec: 8.2, text: "সমস্যা খুঁজে বের করল" },
      { startSec: 8.2, endSec: 11.0, text: "এবং Website আবার সচল করল।" },
      { startSec: 11.0, endSec: 13.45, text: "এটাই SSH-এর শক্তি।" },
      { startSec: 13.45, endSec: 15.95, text: "দূরত্ব এখানে কোনো বাধা নয়।" },
      {
        startSec: 15.95,
        endSec: 21.0,
        text: "তুমি যদি একজন Developer হতে চাও, SSH শেখা শুরু করো আজ থেকেই।",
      },
    ],
  }),
] as const;

export const SSH_SCENE_BY_KEY: Record<SshSceneKey, SshSceneMeta> = {
  scene01: SSH_SCENES[0],
  scene02: SSH_SCENES[1],
  scene03: SSH_SCENES[2],
  scene04: SSH_SCENES[3],
  scene05: SSH_SCENES[4],
  scene06: SSH_SCENES[5],
  scene07: SSH_SCENES[6],
  scene08: SSH_SCENES[7],
  scene09: SSH_SCENES[8],
  scene10: SSH_SCENES[9],
};

export const SSH_NUM_TRANSITIONS = SSH_SCENES.length - 1;

/** Total frames of MainComposition accounting for <TransitionSeries> overlaps */
export const SSH_TOTAL_FRAMES =
  SSH_SCENES.reduce((sum, s) => sum + s.durationFrames, 0) -
  SSH_NUM_TRANSITIONS * SSH_TRANSITION_FRAMES;

/** Helper to get frame inside a scene corresponding to an audio timestamp (in seconds) */
export const cueFrame = (sceneKey: SshSceneKey, audioSec: number): number => {
  const offset = SSH_SCENE_BY_KEY[sceneKey].audioOffsetSec;
  return Math.round((offset + audioSec) * SSH_FPS);
};
