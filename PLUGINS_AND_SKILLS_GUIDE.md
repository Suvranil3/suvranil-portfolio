# 🚀 Antigravity Installed Plugins & Skills Guide

This reference document contains an exhaustive breakdown of all plugins and skills installed in your Antigravity environment (`~/.gemini/config/plugins` and `~/.gemini/config/skills`), organized around the **4 Core Engineering & Design Pillars**.

---

## 🏛️ The 4 High-Priority Directives

| Pillar | System | Domain & Responsibility |
| :--- | :--- | :--- |
| **1. Design Quality** | **Impeccable** | Visual hierarchy, typography scales, intentional spacing, contrast, composition, responsive layout, craft floors. |
| **2. Engineering Discipline** | **Ponytail** | Senior developer mindset, YAGNI, standard library first, zero boilerplate, minimal diffs, performance awareness. |
| **3. Interaction & Motion** | **Emil Kowalski Skills** | Physics/spring curves, micro-interactions, gesture feedback, transition choreography, perceived performance. |
| **4. Anti-Generic Aesthetics** | **Taste Skill** | Anti-AI slop, bespoke editorial art direction, deliberate asymmetry, curated palettes, avoiding generic cards/gradients. |

---

## 📑 Table of Contents
1. [🎨 Frontend & UI Design Systems](#1--frontend--ui-design-systems)
   - [Impeccable](#impeccable)
   - [Taste-Skill Suite (13 Sub-Skills)](#taste-skill-suite)
   - [Emil Kowalski Motion Suite (10 Sub-Skills)](#emil-kowalski-motion-suite)
   - [Modern Web Guidance](#modern-web-guidance)
2. [⚡ Engineering, Quality & Architecture](#2--engineering-quality--architecture)
   - [Ponytail](#ponytail)
   - [Google Antigravity SDK](#google-antigravity-sdk)
3. [📱 Mobile, Cloud & Tooling](#3--mobile-cloud--tooling)
   - [Android CLI Plugin](#android-cli-plugin)
   - [Flutter](#flutter)
   - [Firebase](#firebase)
   - [Chrome DevTools](#chrome-devtools)
   - [DataCloud Telemetry](#datacloud-telemetry)
4. [🧬 Scientific & Bioinformatics Suite (39+ Skills)](#4--scientific--bioinformatics-suite)
5. [📋 Quick Reference Cheat Sheet](#5--quick-reference-cheat-sheet)

---

## 1. 🎨 Frontend & UI Design Systems

### `impeccable`
* **Repository:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable)
* **Location:** `~/.gemini/config/plugins/impeccable` & `~/.gemini/config/skills/impeccable`
* **Core Principles:** 
  - Every element must justify its existence in the visual hierarchy.
  - Typographic tension: intentional contrast between editorial headline weights and crisp body tracking.
  - Spacing rhythm: rhythmic multi-scale gutters, never arbitrary paddings.
* **Modes:** `Persuade` (Landing pages/conversions), `Operate` (App UI/dashboards), `Read` (Docs/editorial), `Experience` (Portfolios/showcases).

---

### `taste-skill` Suite
* **Repository:** [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)
* **Location:** `~/.gemini/config/plugins/taste-skill`
* **13 Sub-Skills:**
  1. `taste-skill` / `taste-skill-v1`: Core anti-generic frontend design framework.
  2. `brutalist-skill`: High-contrast industrial grids, raw Swiss type, blueprint lines.
  3. `minimalist-skill`: Clean editorial monochrome, generous whitespace, flat bento arrangements.
  4. `soft-skill`: Glassmorphism, refined micro-shadows, subtle tactile cards.
  5. `brandkit`: Color tokens, typography scales, moodboards, brand identity decks.
  6. `redesign-skill`: Modern visual overhaul while preserving existing business logic.
  7. `image-to-code-skill`: Translates design mockups into pixel-accurate HTML/CSS/React.
  8. `imagegen-frontend-web`: Section-by-section web UI image references.
  9. `imagegen-frontend-mobile`: Native iOS/Android phone mockup generation.
  10. `gpt-tasteskill`: GSAP pinning, scroll-triggered scrub timelines.
  11. `stitch-skill`: Google Stitch UI semantic design systems.
  12. `output-skill`: Complete code generation with zero placeholder comments.

---

### `emilkowalski-skills` (Motion & Interaction)
* **Repository:** [emilkowalski/skills](https://github.com/emilkowalski/skills)
* **Location:** `~/.gemini/config/plugins/emilkowalski-skills`
* **10 Sub-Skills:**
  1. `animate`: Implementation of spring physics, velocity conservation, and natural timing curves.
  2. `animation-vocabulary`: Precise terminology (damping, stiffness, mass, easing curves, layout shifts).
  3. `apple-design`: Tactile fluid interactions, subtle scale on tap, haptic visual feedback.
  4. `ask-sonner`: Toast notifications and stacked micro-feedback components.
  5. `emil-design-eng`: Craft bridge between design directors and frontend engineering.
  6. `find-animation-opportunities`: Identifies key high-value moments for motion (state changes, layout shifts, navigation).
  7. `improve-animations`: Audits and refines existing clunky/stiff CSS transitions into organic motion.
  8. `pick-ui-library`: Guides selection of Radix, Framer Motion, GSAP, or pure CSS transitions.
  9. `prototype`: Rapid interactive prototyping without heavy scaffolding.
  10. `review-animations`: Frame-by-frame critique of timing, easing, layout jumps, and perceived performance.

---

### `modern-web-guidance-plugin`
* **Repository:** [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)
* **Location:** `~/.gemini/config/plugins/modern-web-guidance-plugin`
* **What it Does:** Performance optimization, Core Web Vitals, modern semantic HTML5, native CSS features, and accessibility (ARIA/WCAG).

---

## 2. ⚡ Engineering, Quality & Architecture

### `ponytail`
* **Repository:** [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)
* **Location:** `~/.gemini/config/plugins/ponytail`
* **Mindset:** **The best code is the code you never have to write.**
* **The Ladder:** 
  1. Does this need to exist at all? (YAGNI)
  2. Already in this codebase? (Reuse)
  3. Stdlib does it? (Use native language tools)
  4. Native platform feature covers it? (HTML/CSS over JS)
  5. Already installed dependency? (No new packages)
  6. Can it be one line? (One line)
  7. Minimum clean code that works.
* **Commands:** `/ponytail [lite|full|ultra]`, `/ponytail-review`, `/ponytail-audit`, `/ponytail-debt`, `/ponytail-gain`, `/ponytail-help`.

---

### `google-antigravity-sdk`
* **Location:** `~/.gemini/config/plugins/google-antigravity-sdk`
* **What it Does:** Python SDK for building autonomous multi-agent systems and custom tool extensions.

---

## 3. 📱 Mobile, Cloud & Tooling

* **`android-cli-plugin`**: CLI build automation, Gradle tasks, Android SDK diagnostics, and emulator flows.
* **`flutter`**: State management, reactive widgets, and performance profiling for cross-platform apps.
* **`firebase`**: Firestore security rules, Firebase Auth, serverless functions, and hosting deployments.
* **`chrome-devtools-plugin`**: Puppeteer browser automation, runtime debugging, and Lighthouse audit runs.
* **`googlecloudtools.datacloud_telemetry`**: Pipeline telemetry and cloud metrics for Google Cloud.

---

## 4. 🧬 Scientific & Bioinformatics Suite

* **`science` (39+ Skills)**: AlphaFold 3D structures, ChEMBL, PubChem, PubMed, ClinVar, Ensembl, UniProt, PyMOL molecular visualization, BLAST, and variant effect predictors.

---

## 5. 📋 Quick Reference Cheat Sheet

| Task | Recommended System | Example Prompt |
| :--- | :--- | :--- |
| **High-End UI & Visual Hierarchy** | `impeccable` | *"Apply impeccable principles to construct this hero section"* |
| **Bespoke, Anti-Slop Aesthetic** | `taste-skill` | *"Use taste-skill (minimalist) to lay out the project grid"* |
| **Fluid Spring & Micro-Motion** | `emilkowalski-skills` | *"Use emilkowalski:animate to craft natural spring hover states"* |
| **Zero-Boilerplate Clean Code** | `ponytail` | *"ponytail: implement the state manager with the minimal diff"* |
| **Codebloat Review** | `ponytail:ponytail-review` | *"/ponytail-review this component"* |
| **Whole Repo Audit** | `ponytail:ponytail-audit` | *"/ponytail-audit this project"* |
| **Animation Quality Review** | `emilkowalski-skills:review-animations` | *"Review this transition for jank and timing"* |
