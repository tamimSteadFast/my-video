# Lesson 29 — Few-Shot Prompting (Facebook Reels 9:16 Storyboard)

## Production Specs
- **Format:** 1080 × 1920 (9:16), 30 fps, H.264 MP4 + 1080 × 1920 PNG Thumbnail
- **Total Duration:** 41.250s (1,238 frames at 30 fps — synced to `full_narration_merged_all_scenes.wav`, uncut)
- **Hook Text (Frame 0, exact):** `ChatGPT-কে code দিলে ভুল fix করে?`
- **Thumbnail Text (exact):** `ভুল Fix কেন?`
- **Brand Palette:** Dark navy (`#060A18` → `#0E1632`), Neon Cyan (`#22D3EE`), Neon Purple (`#A855F7`), Warning Yellow (`#FACC15`, used strictly for hook/warning word)
- **Consistent Character:** Young Bangladeshi developer in dark hoodie with laptop in a dark navy room with neon cyan-purple rim light (`public/few-shot-lesson-29/dev-hero.png`), anchored visually across every scene and thumbnail.
- **Branding:** Subtle `"AI শিখি"` top-left corner badge (no lesson number, no logo intro, no third-party watermarks).
- **Audio Mix:** Original narration preserved uncut + custom dark ambient synth underscore (`bgm-ambient.wav`, ducked low under voice) + subtle motion SFX (`whoosh`, `pop`, `click`, `chime`, `riser`), finalized to ~-14 LUFS.

## Audio vs SRT Timing Audit
The SRT file (`narration_subtitles.srt`) rounds each scene to whole seconds (`42.000s` total), while the actual WAV files total `41.250s`:
- Scene 1: `0.000s – 6.280s` (SRT: `0–6s`, +0.28s)
- Scene 2: `6.280s – 13.070s` (SRT: `6–13s`, -0.21s dur)
- Scene 3: `13.070s – 19.420s` (SRT: `13–20s`, -0.65s dur)
- Scene 4: `19.420s – 27.040s` (SRT: `20–28s`, -0.38s dur)
- Scene 5: `27.040s – 33.360s` (SRT: `28–34s`, +0.32s dur)
- Scene 6: `33.360s – 41.250s` (SRT: `34–42s`, -0.11s dur)

Per specification, **audio is trusted as the timing truth** and captions remain **100% verbatim from the SRT**, split at detected WAV speech pauses with real-time karaoke word highlighting.

---

## Scene-by-Scene Breakdown

### Scene 1 — Pattern Interrupt & Open Loop (`0.000s – 6.280s` | Frames `0 – 188`)
- **Narration (verbatim SRT #1):**
  - `0.00–3.90s`: `AI-কে বারবার instruction দিয়েও কি expected output পাচ্ছো না?`
  - `3.90–6.28s`: `তাহলে একটা technique তোমার কাজে আসবে।`
- **Visual Beats (motion every ≤ 2s):**
  - **0.00–0.45s:** Instant cold open on developer hero backdrop (no fade-in, no title card). `ChatGPT-কে code দিলে ভুল fix করে?` slams into the top safe zone (`y ≈ 205px`) with fast scale-in; `ভুল` flashes in warning yellow (`#FACC15`).
  - **0.50–2.10s:** Phone-readable code card (`fix_bug.ts`, `36px` monospace) pops in showing `Prompt: "Fix auth bug"` → `❌ Wrong fix returned`.
  - **2.10–3.90s:** Retry counter escalates (`Instruction ×2`, `Instruction ×3`) with red/yellow error pulse, visually proving repeated instructions alone fail.
  - **3.90–6.28s:** Error card whips aside; a glowing cyan-purple **Open Loop Card** (`THE TECHNIQUE → ???`) pulses with a riser SFX, hooking the viewer into Scene 2.

### Scene 2 — Technique Reveal: Few-Shot Prompting (`6.280s – 13.070s` | Frames `188 – 392`)
- **Narration (verbatim SRT #2):**
  - `0.00–1.77s`: `এর নাম Few-Shot Prompting।`
  - `1.77–4.78s`: `এখানে AI-কে instruction দেওয়ার পাশাপাশি`
  - `4.78–6.79s`: `কয়েকটি সঠিক example দেখানো হয়।`
- **Visual Beats:**
  - **0.00–1.77s:** Snappy whip-push transition. Hero kinetic typography reveals **`Few-Shot Prompting`** with glowing cyan-to-purple accent bar.
  - **1.77–4.78s:** Prompt Blueprint Diagram builds Step 1: **`Instruction`** card lights up in neon cyan (`"Classify feedback"`).
  - **4.78–6.79s:** Animated `+` beam ignites Step 2: **`Correct Examples`** card lights up in neon purple with glowing `✓ Example 1`, `✓ Example 2` badges.

### Scene 3 — How It Works: Pattern Recognition (`13.070s – 19.420s` | Frames `392 – 583`)
- **Narration (verbatim SRT #3):**
  - `0.00–4.12s`: `এই examples দেখে AI input এবং output-এর pattern বুঝে`
  - `4.12–6.35s`: `নতুন input-এর জন্য response তৈরি করে।`
- **Visual Beats:**
  - **0.00–1.80s:** Top node lights up: `Examples` (`Input → Output` pairs) with glowing signal lines.
  - **1.80–4.12s:** Signal packets stream into the center **`AI Pattern Engine`** node (rotating cyan-purple core) which locks onto `Pattern Learned ✓`.
  - **4.12–6.35s:** Bottom stage triggers: `New Input` feeds in and emits a glowing **`Accurate Response`** card with camera push-in.

### Scene 4 — Live Example: Customer Feedback Classification (`19.420s – 27.040s` | Frames `583 – 811`)
- **Narration (verbatim SRT #4):**
  - `0.00–2.83s`: `ধরো, customer feedback classify করবে।`
  - `2.83–5.35s`: `Amazing service মানে Positive,`
  - `5.35–7.62s`: `আর Bad product মানে Negative।`
- **Visual Beats:**
  - **0.00–2.83s:** Zoomed phone-readable prompt editor (`feedback_prompt.txt`, `36px` monospace) enters with `Task: Classify customer feedback` highlighted.
  - **2.83–5.35s:** Example 1 focuses & lights up: `"Amazing service"` → **`Positive`** (neon cyan pill).
  - **5.35–7.62s:** Example 2 focuses & lights up: `"Bad product"` → **`Negative`** (neon purple pill).

### Scene 5 — Live Inference on New Feedback (`27.040s – 33.360s` | Frames `811 – 1001`)
- **Narration (verbatim SRT #5):**
  - `0.00–1.52s`: `এখন নতুন feedback দিলে`
  - `1.52–3.85s`: `AI আগের examples অনুসরণ করে`
  - `3.85–6.32s`: `Positive অথবা Negative output দিতে পারে।`
- **Visual Beats:**
  - **0.00–1.52s:** Match-cut from Scene 4's prompt editor. New live input row slides in (`36px` monospace): `"Fast delivery, loved it!"`.
  - **1.52–3.85s:** Cyan-purple scanner beam sweeps across Example 1 & 2, visually linking the prior examples to the new input (`Following Pattern...`).
  - **3.85–6.32s:** Output resolves with crisp pop + chime: **`Positive`** alongside dual output meter (`Positive` / `Negative`).

### Scene 6 — Golden Rule, Engagement Question & Seamless Loop (`33.360s – 41.250s` | Frames `1001 – 1238`)
- **Narration (verbatim SRT #6):**
  - `0.00–2.80s`: `মনে রেখো, examples হতে হবে consistent।`
  - `2.80–6.22s`: `এবার বলো, তোমার application-এ কোথায় এটি ব্যবহার করবে?`
  - `6.22–7.89s`: `এমন আরও শিখতে Follow করো।`
- **Visual Beats:**
  - **0.00–2.80s:** Consistency Check card (`✓ Consistent Format` vs `✕ Mixed Format`) slams in cleanly.
  - **2.80–6.22s:** Bold on-screen engagement question card: **`তোমার application-এ কোথায় এটি ব্যবহার করবে?`** with animated use-case pills (`Code Fix`, `Support`, `Tagging`).
  - **6.22–7.89s:** Clean `"Follow করো"` CTA pill + **Seamless Loop Transition**: overlay cards glide out and the developer hero frame matches Scene 1 Frame 0's exact scale, lighting, and composition for an effortless Facebook Reels replay loop.
