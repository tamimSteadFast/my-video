# Storyboard — Lesson 31: Function Calling

## Production Spec
- **Lesson Name:** Function Calling
- **Source Folder:** `/home/tamim/Documents/my-video/public/AI video audio/lesson 31(Function Calling)`
- **Platform:** Facebook Reels (9:16 Vertical)
- **Resolution & FPS:** 1080 × 1920, 30 fps, H.264 MP4
- **Total Duration:** `36.900s` (`1107` frames @ 30fps) — exact match to `full_narration_merged_all_scenes.wav`
- **Hook Text (Frame 0, exact):** `ChatGPT-কে code দিলে ভুল fix করে?`
- **Thumbnail Text (exact):** `ভুল Fix কেন?`
- **Brand System:** Dark navy (`#050916` / `#0B132B`), Neon Cyan (`#22D3EE`), Purple (`#A855F7`), Warning Yellow (`#FACC15` reserved strictly for hook/warning words). Consistent young Bangladeshi developer character (`dev-hero.png`), subtle top-left `AI শিখি` logo, Hind Siliguri Bold + Inter + JetBrains Mono (code ≥ 34px).
- **Facebook Reels Safe Zones:** Top ≥ 192px (`205px`), Bottom ≥ 346px (`370px`), Right ≥ 136px (`136px`).

## Audio vs SRT Timing Audit
> **Discrepancy detected & resolved (Audio trusted as ground truth):**
> `narration_subtitles.srt` uses rounded integer second boundaries (`0–6, 6–12, 12–18, 18–25, 25–31, 31–38` = `38.000s`), whereas the actual WAV files concatenated into `full_narration_merged_all_scenes.wav` total **`36.900s`**:
> - **Scene 1 (`scene_01_curious_scene_1.wav`):** `0.000s – 5.820s` (`5.820s` actual vs `0.000s – 6.000s` SRT)
> - **Scene 2 (`scene_02_explaining_scene_2.wav`):** `5.820s – 11.380s` (`5.560s` actual vs `6.000s – 12.000s` SRT)
> - **Scene 3 (`scene_03_demonstrative_scene_3.wav`):** `11.380s – 17.080s` (`5.700s` actual vs `12.000s – 18.000s` SRT)
> - **Scene 4 (`scene_04_confident_scene_4.wav`):** `17.080s – 23.810s` (`6.730s` actual vs `18.000s – 25.000s` SRT)
> - **Scene 5 (`scene_05_educational_scene_5.wav`):** `23.810s – 29.810s` (`6.000s` actual vs `25.000s – 31.000s` SRT)
> - **Scene 6 (`scene_06_excited_scene_6.wav`):** `29.810s – 36.900s` (`7.090s` actual vs `31.000s – 38.000s` SRT — 1.19s drift at start!)
>
> All scene cuts and intra-scene caption cue splits are locked to the exact WAV durations and detected speech pauses so visuals and karaoke captions stay 100% synchronized with every spoken word. Every single Bangla and English word in the captions is copied verbatim from `narration_subtitles.srt`.

---

## Scene-by-Scene Storyboard

### Scene 1 — Pattern Interrupt Hook, Text-Only Failure & Function Calling Reveal (`0.000s – 5.820s` | Frames `0 – 175`)
- **Narration (verbatim SRT):**
  - Cue 1a (`0.00s – 3.60s`): `তোমার AI শুধু কথা বলে, কাজ করতে পারে না কেন?` (warnWords: `না`, `কেন?`)
  - Cue 1b (`3.60s – 5.82s`): `এর সমাধান হলো Function Calling!`
- **Visual Beats (motion change every 1.2–1.8s):**
  - **0.00s – 1.30s (f0–39):** Instant pattern interrupt — `ChatGPT-কে code দিলে ভুল fix করে?` scales in aggressively (`0.84 → 1.04 → 1.0` in `0.43s`, zero fade-in, no intro card) with `"ভুল"` in warning yellow (`#FACC15`). Young Bangladeshi developer hero plate at `0.66` opacity. Below it, `chat_only.ts` CodeWindow (`34px` mono) shows blind text-only output: `AI: "Just edit line 12..."` (`TEXT ONLY`).
  - **1.30s – 3.60s (f39–108):** Error shake + red/yellow alert box reveals why: `✕ Cannot Run Tools / API!` + Bangla badge `শুধু কথা বলে — আসল কাজ করতে পারে না!`.
  - **3.60s – 5.82s (f108–175):** Fast spring swap into glowing cyan/purple `SOLUTION UNLOCKED` card showing `AI ──▶ fn({ ... }) ──▶ Real Action` and huge kinetic hero reveal: **`Function Calling`**.
- **SFX:** `pop` (f2), `click` (f39), `pop` (f108), `chime` (f126), `riser` (f148).

### Scene 2 — How Function Calling Connects LLM to External Tools & APIs (`5.820s – 11.380s` | Frames `175 – 341`)
- **Narration (verbatim SRT):**
  - Cue 2a (`0.00s – 2.60s`): `এটি LLM-কে External Tools এবং APIs`
  - Cue 2b (`2.60s – 5.56s`): `ব্যবহারের নির্দেশনা তৈরি করতে সাহায্য করে।`
- **Visual Beats:**
  - **0.00s – 1.40s (f0–42):** Fast left-whip transition. `DevBadge("HOW IT WORKS")` + glowing `LLM` core node springs in with pulsing cyan aura.
  - **1.40s – 3.10s (f42–93):** `External Tools` and `APIs` cards (`⚡ External Tools`, `🌐 REST APIs`) pop in side-by-side (`34px` mono/display) with animated data conduits connecting to the LLM.
  - **3.10s – 5.56s (f93–166):** `FlowConnector("GENERATES INSTRUCTION")` draws downward into `instruction.json` (`34px` mono): `{ "tool": "...", "args": {...} }` with `✓ Structured Instruction` highlight pulse.
- **SFX:** `whoosh` (f0), `pop` (f38), `click` (f58), `chime` (f96).

### Scene 3 — Live Example: Dhaka Weather Prompt & `get_weather` Selection (`11.380s – 17.080s` | Frames `341 – 512`)
- **Narration (verbatim SRT):**
  - Cue 3a (`0.00s – 2.80s`): `ধরো, তুমি বললে ঢাকার আবহাওয়া জানাও।`
  - Cue 3b (`2.80s – 5.70s`): `AI তখন get_weather Function নির্বাচন করবে।`
- **Visual Beats:**
  - **0.00s – 2.80s (f0–84):** Fast upward push. `DevBadge("STEP 1 • TOOL SELECT")` + User Prompt bubble pops in (`"ঢাকার আবহাওয়া জানাও"`, `42px` bold Bangla) with animated `📍 Dhaka` chip.
  - **2.80s – 4.10s (f84–123):** `FlowConnector("AI SCANS TOOLS")` activates `tools.ts` registry showing 3 candidate functions (`send_email`, `get_weather`, `query_db`) at `34px` mono.
  - **4.10s – 5.70s (f123–171):** `get_weather` lights up with neon cyan border, scale punch (`1.04x`), and green `✓ SELECTED` badge while irrelevant tools dim out.
- **SFX:** `whoosh` (f0), `pop` (f16), `click` (f86), `chime` (f123).

### Scene 4 — Model Generates Arguments (`city: "Dhaka"`) + Open-Loop Cliffhanger (`17.080s – 23.810s` | Frames `512 – 714`)
- **Narration (verbatim SRT):**
  - Cue 4a (`0.00s – 2.90s`): `এরপর Model প্রয়োজনীয় Arguments তৈরি করে।`
  - Cue 4b (`2.90s – 5.00s`): `যেমন city Dhaka।`
  - Cue 4c (`5.00s – 6.73s`): `কিন্তু এখানেই কাজ শেষ নয়!` (warnWords: `শেষ`, `নয়!`)
- **Visual Beats:**
  - **0.00s – 2.90s (f0–87):** Zoom-cut into `tool_call.json` CodeWindow (`MODEL OUTPUT`, code `36px`). Shows `function: "get_weather"` and opens `arguments: {` block with glowing purple `ARGUMENTS` focus tag.
  - **2.90s – 5.00s (f87–150):** Exact argument line `"city": "Dhaka"` snaps in at `38px` JetBrains Mono with cyan highlight sweep synced to `"যেমন city Dhaka।"`.
  - **5.00s – 6.73s (f150–202):** Open-loop twist! Warning yellow card (`⚠ কিন্তু এখানেই কাজ শেষ নয়!`) slams in with subtle shake, revealing `Model শুধু JSON বানায় — নিজে API Call করে না!`.
- **SFX:** `whoosh` (f0), `click` (f24), `pop` (f88), `pop` (f150), `riser` (f172).

### Scene 5 — Application Executes Function, Fetches API Data & Returns Result (`23.810s – 29.810s` | Frames `714 – 894`)
- **Narration (verbatim SRT):**
  - Cue 5a (`0.00s – 4.05s`): `তোমার Application Function Execute করে API থেকে Data আনবে।`
  - Cue 5b (`4.05s – 6.00s`): `Result আবার LLM-কে পাঠাবে।`
- **Visual Beats:**
  - **0.00s – 2.00s (f0–60):** Fast left-whip transition. `DevBadge("STEP 3 • APP EXECUTES")` + **`Application`** card executes `get_weather({ city: "Dhaka" })` (`34px` mono) with animated `EXECUTE ⚡` badge.
  - **2.00s – 4.05s (f60–121):** `FlowConnector("API REQUEST")` hits **`Weather API`** card and returns live data payload `{ "temp": "31°C", "sky": "Clear" }` (`34px` mono, green `DATA ✓`).
  - **4.05s – 6.00s (f121–180):** Purple `FlowConnector("RESULT → LLM")` sends the `Result` packet back into the **`LLM`** card (`Result Delivered ✓`), completing the round-trip pipeline!
- **SFX:** `whoosh` (f0), `click` (f20), `pop` (f62), `chime` (f122).

### Scene 6 — Final LLM Answer, Narration Question (`বুঝলে?`), Follow CTA & Seamless Loop (`29.810s – 36.900s` | Frames `894 – 1107`)
- **Narration (verbatim SRT):**
  - Cue 6a (`0.00s – 2.25s`): `LLM এবার উত্তর দেবে। বুঝলে?`
  - Cue 6b (`2.25s – 5.05s`): `এমন AI Engineering শিখতে Follow করো।`
  - Cue 6c (`5.05s – 7.09s`): `তোমার AI-ও শুধু কথা বলবে না!`
- **Visual Beats:**
  - **0.00s – 1.50s (f0–45):** Fast upward push! Verified **`LLM Final Answer`** card pops in: `"ঢাকায় এখন ৩১°C, আকাশ পরিষ্কার ☀️"` (`✓ LIVE API ANSWER`).
  - **1.50s – 5.05s (f45–151):** Narration question card **`বুঝলে?`** springs in bold & interactive (`✕ শুধু কথা` vs `✓ Function Calling = আসল কাজ`) + gradient **`Follow করো AI শিখি →`** CTA button at `2.25s` (`f68`).
  - **5.05s – 7.09s (f151–213, Last 3 seconds):** Final punchline badge (`⚡ তোমার AI-ও শুধু কথা বলবে না!`) glows beneath the on-screen **`বুঝলে?`** question card; during the final `0.55s` (`f195–213`), foreground UI smoothly lifts and fades while the developer hero backdrop ramps back to `0.66` opacity so Frame `1106` loops seamlessly into Frame `0`!
- **SFX:** `whoosh` (f0), `chime` (f12), `pop` (f46), `pop` (f68), `chime` (f152).
