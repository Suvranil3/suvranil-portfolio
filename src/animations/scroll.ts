import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal-init').forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    document.querySelectorAll('.stagger-child').forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  // ═══ 1. Generic Reveal on Scroll ═══
  const revealElements = document.querySelectorAll<HTMLElement>('.reveal-init');
  revealElements.forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // ═══ 2. Text Mask Reveals ═══
  const textMasks = document.querySelectorAll<HTMLElement>('.text-mask');
  textMasks.forEach((mask) => {
    const inner = mask.querySelector('*');
    if (!inner) return;
    gsap.fromTo(
      inner,
      { y: '105%' },
      {
        y: '0%',
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: mask,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // ═══ 3. Stagger Children Reveals ═══
  const staggerContainers = document.querySelectorAll<HTMLElement>('.stagger-container');
  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll('.stagger-child');
    if (!children.length) return;
    gsap.fromTo(
      children,
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // ═══ 4. Parallax on Photo Cards ═══
  const parallaxImages = document.querySelectorAll<HTMLElement>('.parallax-img');
  parallaxImages.forEach((img) => {
    gsap.to(img, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: img.parentElement || img,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      }
    });
  });

  // ═══ 5. Cinematic Image Reveals ═══
  const imgReveals = document.querySelectorAll<HTMLElement>('.img-reveal');
  imgReveals.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => el.classList.add('revealed'),
      once: true
    });
  });

  // ═══ 6. Counter Number Animations ═══
  const counters = document.querySelectorAll<HTMLElement>('[data-count]');
  counters.forEach((el) => {
    const target = el.getAttribute('data-count') || '0';
    const isFloat = target.includes('.');
    const suffix = target.replace(/[0-9.]/g, '');
    const numValue = parseFloat(target);

    const obj = { val: 0 };
    gsap.to(obj, {
      val: numValue,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      onUpdate: () => {
        el.textContent = (isFloat ? obj.val.toFixed(1) : Math.floor(obj.val).toString()) + suffix;
      }
    });
  });

  // ═══ 7. SVG Line Draws ═══
  const lineDraws = document.querySelectorAll<SVGPathElement>('.draw-line');
  lineDraws.forEach((line) => {
    const length = line.getTotalLength ? line.getTotalLength() : 400;
    gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(line, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: line,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ═══ 8. Marquee Speed on Scroll ═══
  const marquees = document.querySelectorAll<HTMLElement>('.marquee-track');
  marquees.forEach((track) => {
    gsap.to(track, {
      animationDuration: '15s',
      ease: 'none',
      scrollTrigger: {
        trigger: track.parentElement || track,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const speed = 25 - (self.progress * 15); // Speed up as you scroll
          track.style.animationDuration = speed + 's';
        }
      }
    });
  });

  // ═══ 9. Hero Pinned Scale Effect ═══
  const heroSection = document.querySelector<HTMLElement>('#hero');
  const heroImage = document.querySelector<HTMLElement>('.hero-bg-image');
  if (heroSection && heroImage) {
    gsap.to(heroImage, {
      scale: 1.1,
      opacity: 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // ═══ 10. Section Divider Red Pulse ═══
  const dividers = document.querySelectorAll<HTMLElement>('.section-divider');
  dividers.forEach((div) => {
    gsap.fromTo(
      div,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: div,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // ═══ 11. Final Scene Elements ═══
  const swordElement = document.querySelector<HTMLElement>('#falling-sword');
  if (swordElement) {
    gsap.fromTo(
      swordElement,
      { y: -120, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '#final-scene',
          start: 'top 65%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
}
