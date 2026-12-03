import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { loadFont as loadIbmPlexSans } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadIbmPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as loadAnekBangla } from "@remotion/google-fonts/AnekBangla";

const archivo = loadArchivo("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const plexSans = loadIbmPlexSans("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const plexMono = loadIbmPlexMono("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const anekBangla = loadAnekBangla("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
});

export const TURF_FONTS = {
  display: archivo.fontFamily,
  sans: `${plexSans.fontFamily}, ${anekBangla.fontFamily}, system-ui, sans-serif`,
  mono: `${plexMono.fontFamily}, ui-monospace, monospace`,
  bangla: `${anekBangla.fontFamily}, ${plexSans.fontFamily}, system-ui, sans-serif`,
} as const;

/**
 * "Floodlight Editorial" design tokens mirrored from Turf/src/app/globals.css
 */
export const TURF_THEME = {
  bg: "#0c1310",
  bgDeep: "#070c0a",
  surface: "#141c18",
  surfaceElevated: "#1b2620",
  ink: "#edeae2",
  muted: "#9aa39c",
  line: "#26302b",
  brand: "#3e8f63",
  brandBright: "#5dbb85",
  brandInk: "#0c1310",
  accent: "#f2b54e",
  held: "#d9a13f",
  full: "#d86a5a",
  radius: 6,
} as const;
