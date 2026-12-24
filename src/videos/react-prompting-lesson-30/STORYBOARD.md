# Storyboard — ReAct Prompting (Facebook Reels 9:16, 1080×1920, 30fps)

## Master Audio & SRT Timing Audit
- **Source Audio**: `public/AI video audio/lesson 30(ReAct Prompting)/full_narration_merged_all_scenes.wav` (34.620s, 24kHz mono 16-bit WAV, uncut)
- **SRT vs. Audio Discrepancy (Trusted Audio)**:
  - `narration_subtitles.srt` rounds scene boundaries to whole seconds (`0–5, 5–12, 12–17, 17–23, 23–30, 30–35 = 35.00s`).
  - Exact WAV durations (`scene_01..06.wav`) total **34.620s** (`1039 frames` at 30fps):
    - Scene 1: `0.00s – 4.98s` (frames `0 – 149`)
    - Scene 2: `4.98s – 12.06s` (frames `149 – 362`)
    - Scene 3: `12.06s – 17.27s` (frames `362 – 518`)
    - Scene 4: `17.27s – 23.13s` (frames `518 – 694`)
    - Scene 5: `23.13s – 29.62s` (frames `694 – 889`)
    - Scene 6: `29.62s – 34.62s` (frames `889 – 1039`)
- **Caption Integrity**: 100% verbatim copy from `narration_subtitles.srt`, split at detected WAV speech pauses into max 2-line centered karaoke cues in Hind Siliguri Bold.
- **Safe Zones**: Top `205px` (>10%), Bottom `370px` (>18%), Right `136px` (clears FB Reels action rail), Left `68px`.
- **Brand**: Dark Navy (`#050916` / `#0B132B`), Neon Cyan (`#22D3EE`), Purple (`#A855F7`), Warning Yellow (`#FACC15` only for hook/warning words). Consistent young Bangladeshi developer hero in dark hoodie with laptop and cyan-purple rim light (`AI শিখি` top-left badge).

---

## Scene-by-Scene Breakdown

### Scene 1 — Pattern-Interrupt Hook & Open Loop (`0.00s – 4.98s`, frames `0 – 149`)
- **Verbatim SRT Narration**:
  - `0.00s – 1.75s`: `AI শুধু উত্তর দেয় কেন?`
  - `1.75s – 4.98s`: `এবার তাকে দিয়ে বাইরের Tools ব্যবহার করে কাজ করিয়ে নিন!`
- **Beat Choreography** (changes every ≤ 1.8s):
  - **Beat 1 (`0.00s – 0.45s`, f0–13)**: Instant pattern interrupt — NO intro, NO fade-in. `HOOK_TEXT` (`ChatGPT-কে code দিলে ভুল fix করে?`) scales in huge (`58px` Hind Siliguri Bold, `ভুল` glowing warning yellow) in the top safe zone over the prominent developer backdrop (`heroVisibility: 0.66`). SFX: `pop`.
  - **Beat 2 (`0.40s – 1.75s`, f12–52)**: Zoomed code editor (`debug.ts`, `34px` JetBrains Mono) snaps in with a red shake (`✕ Guessed fix — No Tools!`), showing why plain AI fails when it only outputs text without checking external tools. SFX: `click`.
  - **Beat 3 (`1.75s – 3.40s`, f52–102)**: Fast visual pivot as narration says `এবার তাকে দিয়ে বাইরের Tools ব্যবহার করে কাজ করিয়ে নিন!` — 3 neon External Tool chips (`Weather API`, `Code Runner`, `Live Search`) snap in and wire into the AI core with animated energy pulses. SFX: `pop` + `click`.
  - **Beat 4 (`3.40s – 4.98s`, f102–149)**: Open-loop teaser bar (`HOW? → ???`) glows cyan-purple with a riser into Scene 2. SFX: `riser`.
- **Transition Out**: Fast whip-left push (`6 frames`).

---

### Scene 2 — ReAct = Reason + Act Reveal (`4.98s – 12.06s`, frames `149 – 362`)
- **Verbatim SRT Narration**:
  - `0.00s – 2.33s` (`4.98s – 7.31s`): `ReAct মানে Reason and Act।`
  - `2.33s – 4.33s` (`7.31s – 9.31s`): `এখানে AI চিন্তা করে,`
  - `4.33s – 7.08s` (`9.31s – 12.06s`): `প্রয়োজন অনুযায়ী External Tools ব্যবহার করে।`
- **Beat Choreography**:
  - **Beat 1 (`0.00s – 2.33s`, f0–70)**: Hero kinetic typography reveal — `ReAct` splits cleanly into glowing cyan **`Re` = Reason** + purple **`Act` = Act** cards with animated `+` connector. SFX: `whoosh` + `chime`.
  - **Beat 2 (`2.33s – 4.33s`, f70–130)**: `REASON` card zooms & highlights cyan (`Thought: "Need live data?"`) with animated neural pulse bars as narration says `এখানে AI চিন্তা করে,`. SFX: `pop`.
  - **Beat 3 (`4.33s – 7.08s`, f130–213)**: Animated `FlowConnector` fires down into `ACT → External Tools` card (`API`, `Terminal`, `Database` badges lighting up sequentially every 0.7s). SFX: `click` × 2.
- **Transition Out**: Fast push-up (`6 frames`).

---

### Scene 3 — Real-World Scenario: Dhaka Weather (`12.06s – 17.27s`, frames `362 – 518`)
- **Verbatim SRT Narration**:
  - `0.00s – 2.02s` (`12.06s – 14.08s`): `ধরুন, ঢাকার Weather জানতে চান।`
  - `2.02s – 5.21s` (`14.08s – 17.27s`): `AI প্রথমে বুঝবে, তার Live Weather Data প্রয়োজন।`
- **Beat Choreography**:
  - **Beat 1 (`0.00s – 2.02s`, f0–61)**: Prompt UI mockup (`prompt.chat`) pops in with user query: `"Dhaka-r weather kemon?"` (`35px` readable text) + animated Dhaka location pin badge (`Dhaka, BD`). SFX: `whoosh` + `pop`.
  - **Beat 2 (`2.02s – 3.60s`, f61–108)**: AI `REASON` terminal (`agent_thought.log`, `34px` mono) opens below: `Thought: Static memory outdated` → warning badge `STALE`. SFX: `click`.
  - **Beat 3 (`3.60s – 5.21s`, f108–156)**: Highlight flips to glowing cyan line: `Need: Live Weather Data ✓` with pulsing radar signal pointing into Scene 4. SFX: `chime`.
- **Transition Out**: Fast zoom match-cut (`6 frames`).

---

### Scene 4 — Live Weather API Call, Observation & Analysis (`17.27s – 23.13s`, frames `518 – 694`)
- **Verbatim SRT Narration**:
  - `0.00s – 2.15s` (`17.27s – 19.42s`): `এরপর Weather API Call করবে,`
  - `2.15s – 3.72s` (`19.42s – 20.99s`): `Result পর্যবেক্ষণ করবে`
  - `3.72s – 5.86s` (`20.99s – 23.13s`): `এবং পাওয়া Data বিশ্লেষণ করবে।`
- **Beat Choreography** (zoomed `>= 34px` code/JSON):
  - **Beat 1 (`0.00s – 2.15s`, f0–65)**: `ACTION` code window (`weather_api.ts`, `35px` mono) fires `GET /weather?city=Dhaka` with animated network progress bar (`200 OK`). SFX: `whoosh` + `click`.
  - **Beat 2 (`2.15s – 3.72s`, f65–112)**: `OBSERVATION` JSON response card snaps in below (`34px` mono): `{ "temp": "29°C", "sky": "Clear" }` with scanning highlight bar. SFX: `pop`.
  - **Beat 3 (`3.72s – 5.86s`, f112–176)**: `ANALYZE` output card locks in with verified live answer: `✓ Dhaka: 29°C, Clear Sky` (cyan glow). SFX: `chime`.
- **Transition Out**: Fast whip-left (`6 frames`).

---

### Scene 5 — The ReAct Loop (`23.13s – 29.62s`, frames `694 – 889`)
- **Verbatim SRT Narration**:
  - `0.00s – 4.35s` (`23.13s – 27.48s`): `এভাবেই Reason, Action এবং Observation Loop অনুসরণ করে`
  - `4.35s – 6.49s` (`27.48s – 29.62s`): `AI জটিল কাজ সম্পন্ন করতে পারে।`
- **Beat Choreography** (exact word-synced triangular loop diagram):
  - **Beat 1 (`0.00s – 0.70s`, f0–21)**: Circular SVG ReAct Loop ring draws in at center. SFX: `whoosh`.
  - **Beat 2 (`0.70s – 1.60s`, f21–48)**: **`1. REASON`** node lights up bright cyan (`scale 1.08`, glow ring) right on the word `Reason`. SFX: `pop`.
  - **Beat 3 (`1.60s – 2.50s`, f48–75)**: Animated energy dot races along arc → **`2. ACTION`** node lights up bright purple right on `Action`. SFX: `click`.
  - **Beat 4 (`2.50s – 4.35s`, f75–130)**: Energy dot races to **`3. OBSERVATION`** node (cyan-green) right on `Observation`, then completes the feedback loop back to `Reason`. SFX: `click`.
  - **Beat 5 (`4.35s – 6.49s`, f130–195)**: All 3 nodes pulse in sync while bottom badge snaps in: `✓ Complex Task Solved` (`Code Debug • Live APIs • Multi-Step`). SFX: `chime`.
- **Transition Out**: Fast push-left (`6 frames`).

---

### Scene 6 — ReAct Prompting Payoff, On-Screen Question & Seamless Loop (`29.62s – 34.62s`, frames `889 – 1039`)
- **Verbatim SRT Narration**:
  - `0.00s – 1.40s` (`29.62s – 31.02s`): `এটাই ReAct Prompting!`
  - `1.40s – 5.00s` (`31.02s – 34.62s`): `এমন আরও AI Engineering শিখতে Follow করুন AI শিখি।`
- **Beat Choreography**:
  - **Beat 1 (`0.00s – 1.40s`, f0–42)**: Bold payoff card (`ReAct Prompting ✓`) with glowing cyan-purple border (`Reason → Action → Observation`). SFX: `whoosh` + `chime`.
  - **Beat 2 (`1.40s – 3.40s`, f42–102)**: Last ~3s retention pivot — on-screen question echoing Scene 1's narration (`AI শুধু উত্তর দেয় কেন?` → `Tools + ReAct দিয়ে কাজ করান!`) + 3 fast use-case chips (`Code Fix`, `Live API`, `Agents`). SFX: `pop`.
  - **Beat 3 (`3.40s – 4.45s`, f102–134)**: High-contrast `Follow করুন AI শিখি →` gradient CTA pill springs in. SFX: `chime`.
  - **Beat 4 (`4.45s – 5.00s`, f134–150)**: Foreground lifts & fades cleanly while `StudioBackdrop` hero developer visibility smoothly returns to `0.66`, matching Frame 0's exact composition for a seamless Facebook Reels replay loop.

---

## Thumbnail Still (`1080 × 1920 PNG`)
- **Exact Text**: `ভুল Fix কেন?` (`ভুল` warning yellow `#FACC15`, `Fix` neon cyan `#22D3EE`, `কেন?` bold white `#F8FAFC`)
- **Topic Pill**: `ReAct Prompting`
- **Visual Anchor**: Signature young Bangladeshi developer in dark hoodie + laptop + neon cyan-purple rim light, plus bottom contrast bar: `✕ Blind Guess → ✓ ReAct Tools`.
