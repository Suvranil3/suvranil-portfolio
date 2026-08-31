# Portfolio Website --- Technical Stack & Architecture Document

## 1. Core Stack

Recommended stack:

-   Astro
-   TypeScript
-   GSAP
-   GSAP ScrollTrigger
-   Canvas
-   Modern CSS

Architecture:

Astro → HTML → CSS → TypeScript → GSAP → Canvas → Cinematic Assets

## 2. Why Astro

The portfolio is primarily content and does not need a huge client-side
JavaScript application.

Astro allows the initial page to render as lightweight HTML while
interactive animation systems activate independently.

Target:

HTML → Immediate render → Hero visible → Animation engine initializes →
Assets progressively load

Avoid:

Download everything → Initialize huge JS bundle → Download all videos →
Initialize animations → Finally show page

## 3. TypeScript

Use TypeScript for:

-   Animation controllers
-   Canvas rendering
-   Scroll calculations
-   Asset management
-   Project data
-   Interaction logic

## 4. GSAP

Use GSAP for:

-   ScrollTrigger
-   Timeline orchestration
-   Section transitions
-   Parallax
-   Text reveals
-   Camera-like movement
-   Project transitions
-   Final waterfall/sword sequence

Do not stack multiple competing animation engines.

## 5. Canvas

Use Canvas for:

-   Frame-by-frame cinematic sequences
-   Cherry blossom particles
-   Water particles
-   Atmospheric effects
-   Certain cinematic backgrounds

Concept:

Scroll Position → Progress 0--1 → Frame Index → Canvas → Rendered Scene

## 6. Google Flow vs Antigravity

This separation is mandatory.

### Google Flow

Use Flow for creative asset generation:

-   Cinematic shots
-   Environment transformations
-   Character/environment scenes
-   Waterfall
-   Sword
-   Atmospheric footage
-   Transitions

### Antigravity

Use Antigravity for website engineering:

-   Astro structure
-   Components
-   CSS
-   TypeScript
-   GSAP
-   Canvas
-   Responsive behavior
-   Accessibility
-   Asset loading
-   Project pages
-   SEO

Workflow:

YOUR PHOTOS → GOOGLE FLOW → CINEMATIC ASSETS → OPTIMIZATION →
ANTIGRAVITY → FINAL WEBSITE

## 7. Flow Asset Organization

Suggested structure:

``` text
public/
└── assets/
    └── cinematic/
        ├── act-01/
        │   ├── shot-01-darkness/
        │   ├── shot-02-cherry-blossom/
        │   ├── shot-03-photo1-reveal/
        │   └── shot-04-identity/
        ├── act-02/
        ├── act-03/
        ├── projects/
        │   ├── lung-ai/
        │   ├── rentiq/
        │   └── fifa/
        └── final/
            ├── photo3/
            ├── waterfall/
            └── sword/
```

## 8. Frame Sequence Pipeline

For shots that should become scroll-controlled animation:

Flow Video → Select useful section → Extract frames → Resize → Compress
→ WebP/AVIF where appropriate → Canvas → Scroll control

Do not extract every frame at full source resolution.

Optimize according to:

-   Duration
-   Resolution
-   Frame rate
-   Device
-   Visual importance

## 9. Asset Loading

### Critical

Load immediately:

-   HTML
-   CSS
-   Typography
-   Hero image
-   Initial scene

### Near viewport

Load:

-   Next animation
-   Next project media
-   First frame sequence

### Deferred

Load:

-   Lower project videos
-   Waterfall
-   Sword
-   Additional screenshots

## 10. Component Structure

``` text
src/
├── components/
│   ├── Navigation.astro
│   ├── Hero.astro
│   ├── About.astro
│   ├── AcademicJourney.astro
│   ├── Skills.astro
│   ├── AIOrchestration.astro
│   ├── ProjectSection.astro
│   ├── ProjectCard.astro
│   ├── Experience.astro
│   ├── FinalScene.astro
│   └── Contact.astro
│
├── animations/
│   ├── hero.ts
│   ├── scroll.ts
│   ├── projects.ts
│   ├── particles.ts
│   ├── waterfall.ts
│   └── sword.ts
│
├── canvas/
│   ├── FrameSequence.ts
│   ├── ParticleSystem.ts
│   └── SceneRenderer.ts
│
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   ├── academics.ts
│   └── experience.ts
│
├── styles/
│   ├── global.css
│   ├── typography.css
│   ├── animation.css
│   └── responsive.css
│
└── pages/
    └── index.astro
```

## 11. Data-Driven Architecture

Projects should exist as structured data:

``` text
Project
├── title
├── category
├── description
├── technologies
├── github
├── demo
├── problem
├── solution
├── architecture
├── results
└── media
```

This makes future project additions easy.

## 12. Performance

Prioritize:

1.  First Contentful Paint
2.  Largest Contentful Paint
3.  Interaction responsiveness
4.  Smooth scrolling
5.  Animation stability

Avoid unnecessary:

-   JavaScript
-   Autoplay video
-   Huge images
-   DOM particles
-   Excessive blur
-   Expensive filters

## 13. Mobile

### Desktop

Full cinematic experience.

### Tablet

Reduced cinematic complexity.

### Mobile

Content first + selective cinematic experience.

Mobile may use:

-   Fewer particles
-   Fewer frames
-   Simpler transitions
-   Static fallback imagery
-   Shorter animations

## 14. Accessibility

Support:

-   Semantic HTML
-   Keyboard navigation
-   Focus states
-   Alt text
-   Reduced motion
-   Contrast
-   Screen readers

All meaningful project information must exist as HTML, not only inside
Canvas.

## 15. SEO

Include:

-   Title
-   Meta description
-   Open Graph
-   Canonical URL
-   Sitemap
-   Semantic headings
-   Structured project information
-   Descriptive image alt text

## 16. Deployment

Recommended:

GitHub → CI/CD → Vercel → CDN → Portfolio

Version 1 does not need a database.
