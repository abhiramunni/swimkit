# SwimKit — Learn to Swim, Length by Length

A warm, plain-words swimming companion in one self-contained page. The deep end is just more lengths of the shallow end.

**Live:** https://abhiramunni.github.io/swimkit/

## What it does

- **Lane 1 · Session log** — pick your pool length (15/20/25/50 m), lengths swum, minutes, stroke and weight. SwimKit works out distance, pace per 100 m, speed, and a rough calorie estimate (standard MET values), with an animated pool bar filling toward 1 km. Save sessions, delete mistakes, and track a gentle rolling 7-day distance goal.
- **Lane 2 · Lesson ladder** — 12 skills in instructor order across three levels (water confidence → moving through water → real swimming), from blowing bubbles to swimming 400 m without stopping. Tick a skill only when you can do it calmly twice in a row.
- **Lane 3 · Stroke library** — freestyle, backstroke, breaststroke, butterfly and elementary backstroke in plain words: arms and legs, breathing, the common beginner mistake, and one drill that fixes it.
- **Lane 4 · Bubble breathing** — a guided 10-cycle practice (in for 2 counts, bubble out for 4) with a breathing bubble animation and clear safety warnings.
- **Lane 5 · Swim-bag checklist** — 8 essentials to tick off as they go in the bag.
- **Lane 6 · Guides** — lane manners, leak-free goggles, training frequency, chlorine care, eating before a swim, and pool vs open water. Copy a summary, remove samples, or erase everything.

## Hand-checked example

20 lengths × 25 m = **500 m**. Over 30 minutes that is **6:00 per 100 m** and **1.0 km/h**.
Freestyle at MET 8 × 70 kg × 0.5 h = **280 kcal** (rough estimate). Butterfly: MET 11 → **385 kcal**.

## Design

Warm editorial pool-deck: ivory paper, espresso ink, bronze/amber/terracotta, deep teal water accents, Fraunces + Inter. Six "lanes" with numbered lane discs and an animated lane-rope header — structurally different from the previous builds. Cinematic wave intro (tap to skip, quick on return), 3-step coach, AI-generated golden-hour pool photography with slow Ken Burns drift.

## Privacy & safety

No backend, no signup, no tracking. Everything is stored only in your browser (`swimkit_v1` in localStorage) and can be erased in Lane 6. Guidance is general information for supervised pools — learn with a qualified instructor, never practise breath-holding alone, and never swim alone in open water.

## QA

`qa-test.js` — 73 headless jsdom assertions: intro/coach, hand-checked distance/pace/speed/calorie maths, save/delete/validation, goal tracking, ladder ticks, stroke accordion, breathing timer, gear checklist, sample removal, two-tap erase, zero uncaught JS errors. `node --check` clean.

## Files

- `index.html` — the whole app (single file, no build step)
- `swimkit-hero.webp`, `swimkit-flatlay.webp` — AI-generated photography
- Topic docs: LESSON-LADDER, STROKES, BREATHING, SESSION-LOG, PACE-AND-CALORIES, GEAR, POOL-MANNERS, SAFETY, GOGGLES, TRAINING-FREQUENCY, OPEN-WATER, PRIVACY, STORAGE, ACCESSIBILITY
