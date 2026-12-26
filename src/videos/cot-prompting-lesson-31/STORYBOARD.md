# Storyboard — Lesson 31: Chain-of-Thought (CoT) Prompting

## Production Spec
- **Platform:** Facebook Reels (9:16 Vertical)
- **Resolution & FPS:** 1080 × 1920, 30 fps, H.264 MP4
- **Total Duration:** `41.310s` (`1240` frames @ 30fps) — exact match to `full_narration_merged_all_scenes.wav`
- **Hook Text (Frame 0, exact):** `ChatGPT-কে code দিলে ভুল fix করে?`
- **Thumbnail Text (exact):** `ভুল Fix কেন?`
- **Brand System:** Dark navy (`#050916` / `#0B132B`), Neon Cyan (`#22D3EE`), Purple (`#A855F7`), Warning Yellow (`#FACC15` reserved strictly for hook/warning words). Consistent young Bangladeshi developer character (`dev-hero.png`), subtle top-left `AI শিখি` logo, Hind Siliguri Bold + Inter + JetBrains Mono (code ≥ 34px).
- **Facebook Reels Safe Zones:** Top ≥ 192px (`205px`), Bottom ≥ 346px (`370px`), Right ≥ 136px (`136px`).

## Audio vs SRT Timing Audit
> **Discrepancy detected & resolved (Audio trusted as ground truth):**
> `narration_subtitles.srt` uses rounded integer second boundaries (`0–8, 8–14, 14–20, 20–27, 27–34, 34–42` = `42.000s`), whereas the actual WAV files concatenated into `full_narration_merged_all_scenes.wav` total **`41.310s`**:
> - Scene 1: `0.000s – 7.770s` (`7.770s`, SRT had `8.000s`)
> - Scene 2: `7.770s – 13.180s` (`5.410s`, SRT had `6.000s`)
> - Scene 3: `13.180s – 19.300s` (`6.120s`, SRT had `6.000s`)
> - Scene 4: `19.300s – 26.240s` (`6.940s`, SRT had `7.000s`)
> - Scene 5: `26.240s – 33.000s` (`6.760s`, SRT had `7.000s`)
> - Scene 6: `33.000s – 41.310s` (`8.310s`, SRT had `8.000s`)
>
> All scene cuts and sub-scene caption cue splits are locked to the exact WAV durations and silence-pause timestamps so captions and visuals stay 100% in sync with the spoken voice. Every caption string is copied verbatim from `narration_subtitles.srt`.

---

## Scene-by-Scene Storyboard

### Scene 1 — Pattern Interrupt Hook, Hidden Calculation Bug & CoT Reveal (`0.000s – 7.770s` | Frames `0 – 233`)
- **Narration (verbatim SRT):**
  - Cue 1a (`0.00s – 3.70s`): `AI উত্তর দেয়, কিন্তু মাঝের হিসাবটাই যদি ভুল হয়?` (warnWord: `ভুল`)
  - Cue 1b (`3.70s – 7.77s`): `এই সমস্যার সমাধানে কাজে আসে Chain-of-Thought Prompting।`
- **Visual Beats (change every 1.3–2.5s):**
  - **0.00s – 1.35s (f0–40):** Instant pattern interrupt — `ChatGPT-কে code দিলে ভুল fix করে?` scales in aggressively (`0.84 → 1.04 → 1.0` in 0.43s) with `"ভুল"` in warning yellow. Hero developer plate visible at `0.66` opacity. Below it, `fix_price.ts` CodeWindow shows AI outputting an instant fix (`return 85`).
  - **1.35s – 3.70s (f40–111):** Red error shake + X-ray reveal inside `fix_price.ts` exposing the broken hidden middle calculation (`// hidden: 120 * 0.25 = 35 ❌`) and warning bar `✕ Wrong Middle Step!`.
  - **3.70s – 6.20s (f111–186):** Fast swap into glowing cyan/purple solution card (`SOLUTION UNLOCKED`) with 3 animated reasoning chain nodes (`Step 1` → `Step 2` → `Step 3`) lighting up sequentially.
  - **6.20s – 7.77s (f186–233):** Kinetic reveal of **Chain-of-Thought Prompting** with neon chain-link badge (`CoT`) + riser into Scene 2.
- **SFX:** `pop` (f2), `click` (f42), `pop` (f112), `chime` (f186), `riser` (f205).

### Scene 2 — Direct Answer vs Step-by-Step Breakdown (`7.770s – 13.180s` | Frames `233 – 395`)
- **Narration (verbatim SRT):**
  - Cue 2a (`0.00s – 2.40s`): `এখানে AI-কে সরাসরি উত্তর না দিয়ে` (warnWord: `সরাসরি`)
  - Cue 2b (`2.40s – 5.41s`): `সমস্যাটিকে ছোট ছোট ধাপে সমাধান করতে বলা হয়।`
- **Visual Beats:**
  - **0.00s – 2.40s (f0–72):** Fast left-whip entry. `DevBadge("HOW CoT WORKS")` + `DIRECT ANSWER` card showing `Input ──▶ Output` with red warning tag `✕ No Steps (Guessing)` and strike-pulse.
  - **2.40s – 5.41s (f72–162):** Animated `FlowConnector("STEP-BY-STEP")` draws downward into a glowing `CHAIN-OF-THOUGHT` card where 3 connected step pills (`Step 1` → `Step 2` → `Step 3`) plus `✓ Accurate Answer` pop and illuminate in rhythm.
- **SFX:** `whoosh` (f0), `click` (f20), `pop` (f73), `click` (f96), `chime` (f132).

### Scene 3 — Live Math Example: $120 Product, 25% Discount (`13.180s – 19.300s` | Frames `395 – 579`)
- **Narration (verbatim SRT):**
  - Cue 3a (`0.00s – 3.92s`): `ধরো, একশ বিশ ডলারের পণ্যে পঁচিশ শতাংশ Discount।`
  - Cue 3b (`3.92s – 6.12s`): `প্রথমে Discount হিসাব করবে।`
- **Visual Beats:**
  - **0.00s – 1.80s (f0–54):** Fast upward push. `DevBadge("LIVE EXAMPLE")` + `prompt.txt` CodeWindow (`"Solve step by step:"`) with `$120` price card popping in large and crisp.
  - **1.80s – 3.92s (f54–118):** `25% Discount` neon purple badge slams in beside `$120` with animated discount tag glow.
  - **3.92s – 6.12s (f118–184):** `FlowConnector("STEP 1")` activates a focused cyan box: `Step 1: Calculate Discount` → `120 × 25% = ?` with an animated progress bar leading directly into Scene 4.
- **SFX:** `whoosh` (f0), `pop` (f22), `pop` (f64), `click` (f120).

### Scene 4 — Step-by-Step Calculation: $30 Discount → $90 Final (`19.300s – 26.240s` | Frames `579 – 787`)
- **Narration (verbatim SRT):**
  - Cue 4a (`0.00s – 3.18s`): `একশ বিশের পঁচিশ শতাংশ মানে ত্রিশ ডলার।`
  - Cue 4b (`3.18s – 6.94s`): `এবার মূল দাম থেকে ত্রিশ বাদ দিলে থাকে নব্বই ডলার।`
- **Visual Beats:**
  - **0.00s – 3.18s (f0–95):** `cot_steps.log` CodeWindow (code ≥ 36px) computes `Step 1`: `120 × 25%` → **`= $30`** (green `✓ DISCOUNT` badge pops at f50).
  - **3.18s – 6.94s (f95–208):** `FlowConnector("STEP 2")` draws down into `Step 2` card: `$120 - $30` → massive neon cyan final answer **`= $90`** with `✓ VERIFIED` pill at f155.
- **SFX:** `whoosh` (f0), `click` (f20), `chime` (f52), `pop` (f98), `chime` (f158).

### Scene 5 — Verifying Intermediate Steps + Critical Caution (`26.240s – 33.000s` | Frames `787 – 990`)
- **Narration (verbatim SRT):**
  - Cue 5a (`0.00s – 2.53s`): `এভাবে intermediate steps যাচাই করা যায়।`
  - Cue 5b (`2.53s – 6.76s`): `তবে মনে রেখো, AI-এর প্রতিটি reasoning সঠিক নাও হতে পারে।` (warnWords: `সঠিক`, `নাও`)
- **Visual Beats:**
  - **0.00s – 2.53s (f0–76):** `reasoning_trace.log` verification card with a cyan scanner sweep checking `✓ Step 1: 120 × 25% = $30` and `✓ Step 2: $120 - $30 = $90` (`intermediate steps` highlighted in cyan).
  - **2.53s – 6.76s (f76–203):** Caution shift! Yellow warning card (`⚠ CAUTION`) springs in at f78 with pulsing border: `"AI-এর প্রতিটি reasoning সঠিক নাও হতে পারে"` + visual row showing `Step ?  ──▶  ⚠ Always Verify` so the viewer remembers to audit AI reasoning.
- **SFX:** `whoosh` (f0), `chime` (f28), `pop` (f78), `click` (f126).

### Scene 6 — Ending Question, Comment/Follow CTA & Seamless Loop (`33.000s – 41.310s` | Frames `990 – 1240`)
- **Narration (verbatim SRT):**
  - Cue 6a (`0.00s – 4.50s`): `তুমিও কি AI-কে শুধু উত্তর নয়, ধাপে ধাপে সমাধান করতে বলো?`
  - Cue 6b (`4.50s – 5.75s`): `কমেন্টে জানাও।`
  - Cue 6c (`5.75s – 8.31s`): `এমন AI Engineering শিখতে Follow করো।`
- **Visual Beats:**
  - **0.00s – 4.50s (f0–135):** High-contrast interactive question card featuring the exact narration question (`তুমিও কি AI-কে শুধু উত্তর নয়, ধাপে ধাপে সমাধান করতে বলো?`) + two animated option chips (`✕ শুধু উত্তর` dimmed vs `✓ ধাপে ধাপে (CoT)` glowing cyan).
  - **4.50s – 5.75s (f135–172):** `কমেন্টে জানাও 💬` CTA pill springs in with purple-cyan border glow.
  - **5.75s – 8.31s (f172–250):** `Follow করো AI শিখি →` gradient CTA pill appears; during final 0.65s (`f230–250`), cards smoothly lift/fade while the developer hero plate ramps back up to `0.66` opacity to loop seamlessly into Frame 0!
- **SFX:** `whoosh` (f0), `pop` (f16), `click` (f76), `pop` (f136), `chime` (f175).
