import voiceoverData from "./voiceover.json";

export const TURF_FPS = 60;
export const TURF_WIDTH = 1080;
export const TURF_HEIGHT = 1920;
export const TURF_TOTAL_FRAMES = voiceoverData.totalFrames; // 6211 frames (~103.52s) @ 60fps

export interface TurfPhrase {
  startSec: number;
  endSec: number;
  text: string;
}

export interface TurfSceneMeta {
  scene: number;
  id: string;
  emotion: string;
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
  audioFile: string;
  audioDurationSec: number;
  audioOffsetFrames: number;
  narration: string;
  phrases: TurfPhrase[];
}

export const TURF_SCENES: TurfSceneMeta[] = voiceoverData.scenes;

export const TURF_SFX = {
  whoosh: "audio/sfx/whoosh.wav",
  pop: "audio/sfx/pop.wav",
  chime: "audio/sfx/chime.wav",
  click: "audio/sfx/click.wav",
  riser: "audio/sfx/riser.wav",
} as const;

export const TURF_CAPTURES = {
  homeBn: "captures/home-bn.png",
  bookSlots: "captures/book-slots.png",
  bookBn: "captures/book-bn.png",
  manualPay: "captures/manual-pay.png",
  ticketQr: "captures/ticket-qr.png",
  aiSupportChat: "captures/ai-support-chat.png",
  adminOverview: "captures/admin-overview.png",
  adminPayments: "captures/admin-payments.png",
  adminToday: "captures/admin-today.png",
  adminSupport: "captures/admin-support.png",
  adminReports: "captures/admin-reports.png",
  adminTeam: "captures/admin-team.png",
} as const;
