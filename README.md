# Suvranil Ghatak — Portfolio

> *Cinematic outside. Engineering inside.*

An immersive, cinematic developer portfolio built with **Astro** and **GSAP**, designed to feel less like a résumé and more like stepping into a dark-fantasy cyber world where every scroll reveals a new chapter of the journey.

![Astro](https://img.shields.io/badge/Astro-4.x-FF5D01?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.x-88CE02?logo=greensock&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Overview

This portfolio takes the visitor on a narrative journey:

**Arrival → Identity → Academics → Skills → AI Engineering → Projects → Philosophy → The Horizon → Contact**

Each section is a cinematic scene — scroll-driven animations, canvas sequences, and carefully choreographed transitions bring the story to life while keeping the engineering substance front and center.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Astro](https://astro.build/) (Static Site Generation) |
| **Language** | TypeScript |
| **Animation** | GSAP (ScrollTrigger, Timeline) |
| **Styling** | Vanilla CSS (custom properties, responsive grid) |
| **Rendering** | HTML-first, zero-JS by default (Astro Islands) |

---

## 🗂️ Project Structure

```
src/
├── animations/      # GSAP animation controllers
├── canvas/          # Canvas-based frame sequences
├── components/      # Astro components (Hero, Skills, Projects, etc.)
│   ├── Hero.astro
│   ├── AcademicJourney.astro
│   ├── Skills.astro
│   ├── ProjectCard.astro
│   ├── AIOrchestration.astro
│   ├── EngineeringPhilosophy.astro
│   ├── FinalScene.astro
│   └── ...
├── data/            # Typed data sources
│   ├── academics.ts
│   ├── experience.ts
│   ├── projects.ts
│   └── skills.ts
├── layouts/         # Page layouts
├── pages/           # Route entry points
│   └── index.astro
└── styles/          # Global + responsive CSS
public/
└── assets/          # Static images, fonts, and media
```

---

## 🚀 Featured Projects

### 🫁 Lung AI
Deep learning pipeline for lung disease detection from CT imagery.  
`Python · TensorFlow · Keras · OpenCV · CNN`

### 🏠 RentIQ
Full-stack rental lifecycle engine — quotations, escrow, invoicing, and returns.  
`TypeScript · Node.js · Express · MongoDB / PostgreSQL · REST APIs`

### ⚽ FIFA World Cup Hub
Tournament management platform with constraint-driven scheduling and live analytics.  
`Java · Python · SQL · REST APIs · Spring`

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/Suvranil3/suvranil-portfolio.git
cd suvranil-portfolio

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The site will be available at **http://localhost:4321/**

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Astro dev server with HMR |
| `npm run build` | Type-check and build the production bundle |
| `npm run preview` | Preview the built site locally |

---

## 🎬 Design Philosophy

- **Cinematic storytelling** — every section is a scene, not a card grid
- **Scroll-driven narrative** — GSAP ScrollTrigger choreographs the entire journey
- **Performance-first** — HTML renders instantly; heavy assets lazy-load
- **Accessibility** — respects `prefers-reduced-motion`; semantic HTML throughout
- **Mobile-adaptive** — lighter animation experience on smaller viewports

---

## 👤 About

**Suvranil Ghatak**  
B.Tech Computer Science Engineering · AI/ML Specialization

- 🔗 [GitHub](https://github.com/Suvranil3)
- 🔗 [LinkedIn](https://linkedin.com/in/suvranilghatak)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
