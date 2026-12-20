# Lesson 26 Storyboard — Constraining Prompts in AI Engineering

- **Format**: 1080 × 1920 (9:16), 30 fps, Facebook Reels
- **Audio**: `public/AI video audio/lesson 26(Constraining Prompts in AI Engineering)/full_narration_merged_all_scenes.wav` (114.740s / 3,443 frames)
- **Language**: Bangla narration & mobile-safe Bangla captions
- **Visual Style**: Premium cinematic dark-mode AI Engineering education (`#060A18` → `#0E1632`, cyan `#22D3EE`, amber `#FBBF24`, violet `#A78BFA`, green `#34D399`, rose `#FB7185`)

---

## Scene 1 — Hook: Unconstrained AI vs Constraining Prompts (`0.000s – 14.280s`)
- **Narration**: "তুমি কি কখনো লক্ষ্য করেছ, AI-কে একটি সাধারণ Instruction দিলে সে অনেক সময় প্রয়োজনের বাইরেও উত্তর দিতে শুরু করে? এই সমস্যার সমাধানে Prompt Engineering-এর একটি গুরুত্বপূর্ণ Technique হলো Constraining Prompts।"
- **Visuals**:
  - Animated chat UI mockup with a generic prompt (`"Help the user"`) causing overflowing, off-topic response lines and an `OUT OF BOUNDS` pulse.
  - At `~8.0s`, laser boundary brackets snap shut around the LLM response, revealing the hero title card **Constraining Prompts**.

## Scene 2 — Definition: Rules, Boundaries & Limitations (`14.280s – 28.010s`)
- **Narration**: "Constraining Prompts হলো এমন একটি Technique, যেখানে আমরা LLM-এর জন্য নির্দিষ্ট Rules, Boundaries এবং Limitations তৈরি করি। অর্থাৎ AI কী করতে পারবে এবং কী করতে পারবে না, তা স্পষ্টভাবে নির্ধারণ করে দিই।"
- **Visuals**:
  - Central animated `LLM Core` node surrounded by 3 pulsing constraint pillars: **Rules**, **Boundaries**, **Limitations**.
  - Below, a crisp two-column **CAN DO (✓)** vs **CANNOT DO (✕)** decision matrix lights up in sync with the second sentence.

## Scene 3 — Real Example: E-commerce Scope Constraint (`28.010s – 43.450s`)
- **Narration**: "ধরো, তুমি একটি E-commerce Customer Support Chatbot তৈরি করছ। তুমি চাও, AI শুধু Product, Order, Payment এবং Delivery সম্পর্কিত প্রশ্নের উত্তর দেবে। অন্য কোনো বিষয়ে উত্তর দেবে না। এটিই হলো Scope Constraint।"
- **Visuals**:
  - E-commerce Support Chatbot interface mockup.
  - 4 allowed scope chips (**Product**, **Order**, **Payment**, **Delivery**) illuminate in emerald green as they pass through the Scope Gate.
  - Off-topic queries (`"Write a poem"`, `"Stock advice"`) hit a rose `BLOCKED • OUT OF SCOPE` barrier, concluding with the **Scope Constraint** badge.

## Scene 4 — 6 Types of Constraining Prompts (`43.450s – 58.870s`)
- **Narration**: "Constraining Prompts-এর বিভিন্ন ধরন রয়েছে। যেমন Scope Constraint, Length Constraint, Format Constraint, Behavioral Constraint, Input Constraint এবং Output Constraint। প্রতিটি Constraint AI-এর কাজকে একটি নির্দিষ্ট সীমার মধ্যে রাখে।"
- **Visuals**:
  - 2×3 animated bento grid where each constraint card springs in and highlights as named:
    1. **Scope Constraint** (Domain boundary)
    2. **Length Constraint** (Token/word cap)
    3. **Format Constraint** (JSON / Markdown)
    4. **Behavioral Constraint** (Tone & rules)
    5. **Input Constraint** (Allowed queries)
    6. **Output Constraint** (Safe structure)
  - Bottom summary bar showing all 6 locking AI inside a controlled operating range.

## Scene 5 — Live System Prompt Code & JSON Output (`58.870s – 75.230s`)
- **Narration**: "উদাহরণ হিসেবে System Prompt-এ লিখতে পারো, Always respond in Bangla, Keep responses under 100 words এবং Return valid JSON only। এর মাধ্যমে AI-এর Language, Response Length এবং Output Format নিয়ন্ত্রণ করা যায়।"
- **Visuals**:
  - Sleek dark code editor displaying `system_prompt.txt` with 3 highlighted constraint lines animating in sequentially.
  - Live `JSON Output Preview` card below with animated status pills: `Language: Bangla`, `Words: 42 / 100`, `Schema: Valid JSON ✓`.

## Scene 6 — Real-World Software Applications (`75.230s – 87.160s`)
- **Narration**: "একজন AI Engineer হিসেবে তুমি এই Technique ব্যবহার করতে পারবে Customer Support Bot, AI Code Assistant, Resume Analyzer এবং Content Generator-এর মতো বাস্তব Software Application-এ।"
- **Visuals**:
  - Central `Constrained LLM` hub fanning out animated data paths to 4 production app cards:
    - **Customer Support Bot**
    - **AI Code Assistant**
    - **Resume Analyzer**
    - **Content Generator**

## Scene 7 — Production Reality: Beyond Prompt Constraints (`87.160s – 100.610s`)
- **Narration**: "তবে মনে রাখবে, শুধু Prompt Constraint দিলেই AI সম্পূর্ণ Secure বা Accurate হয় না। Production Application-এ Input Validation, Output Validation, Guardrails এবং Server-side Business Rules ব্যবহার করতে হবে।"
- **Visuals**:
  - Amber/rose caution banner: `Prompt Constraint ≠ 100% Secure / Accurate`.
  - 4-layer animated **Production Defense Stack** pipeline:
    1. `Input Validation`
    2. `Guardrails`
    3. `Output Validation`
    4. `Server-side Business Rules`

## Scene 8 — Closing: Designing Reliable AI Applications (`100.610s – 114.740s`)
- **Narration**: "একজন দক্ষ AI Engineer শুধু AI-কে কাজ করতে শেখান না, বরং কীভাবে নির্দিষ্ট Rules এবং Boundaries মেনে কাজ করতে হবে, সেটাও Design করেন। এটাই Reliable AI Application তৈরির গুরুত্বপূর্ণ একটি ধাপ।"
- **Visuals**:
  - Side-by-side elevation card: `Tasking AI` → `Designing Rules & Boundaries`.
  - Glowing **Reliable AI Application** seal with animated orbital ring and Lesson 26 completion badge.
