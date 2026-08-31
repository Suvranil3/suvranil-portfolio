interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  isEmber: boolean;
  life: number;
  maxLife: number;
}

export class AtmosphericParticleEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private animationFrameId: number | null = null;
  private width = 0;
  private height = 0;
  private isVisible = true;
  private particleCount = 30;
  private mouseX = 0;
  private mouseY = 0;

  constructor(canvasId: string) {
    const canvasEl = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvasEl) {
      throw new Error(`AtmosphericParticleEngine: Canvas with id '${canvasId}' not found.`);
    }
    this.canvas = canvasEl;
    this.ctx = this.canvas.getContext('2d', { alpha: true });

    // Adapt particle count for mobile
    if (window.innerWidth < 768) {
      this.particleCount = 15;
    }

    this.init();
  }

  private init() {
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize(), { passive: true });

    // Track mouse for radial glow
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    }, { passive: true });

    // Visibility API
    document.addEventListener('visibilitychange', () => {
      this.isVisible = !document.hidden;
      if (this.isVisible && !this.animationFrameId) {
        this.render();
      }
    });

    this.createParticles();
    this.render();
  }

  private handleResize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;

    if (this.ctx) {
      this.ctx.scale(dpr, dpr);
    }
  }

  private createParticles() {
    this.particles = [];
    const emberColors = ['#DC2626', '#EF4444', '#F97316', '#B91C1C', '#991B1B'];
    const mistColors = ['#3B3B3B', '#2A2A2A', '#1F1F1F'];

    for (let i = 0; i < this.particleCount; i++) {
      const isEmber = Math.random() < 0.4;
      const maxLife = 300 + Math.random() * 400;
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: isEmber ? Math.random() * 2.5 + 0.5 : Math.random() * 1.5 + 0.3,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: isEmber ? -(Math.random() * 0.5 + 0.15) : (Math.random() - 0.5) * 0.15,
        opacity: isEmber ? Math.random() * 0.5 + 0.1 : Math.random() * 0.15 + 0.03,
        color: isEmber
          ? emberColors[Math.floor(Math.random() * emberColors.length)]
          : mistColors[Math.floor(Math.random() * mistColors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        isEmber,
        life: Math.random() * maxLife,
        maxLife
      });
    }
  }

  private render = () => {
    if (!this.isVisible || !this.ctx) return;

    this.ctx.clearRect(0, 0, this.width, this.height);

    // Subtle radial glow at mouse position
    if (this.mouseX > 0 && this.mouseY > 0) {
      const gradient = this.ctx.createRadialGradient(
        this.mouseX, this.mouseY, 0,
        this.mouseX, this.mouseY, 200
      );
      gradient.addColorStop(0, 'rgba(220, 38, 38, 0.03)');
      gradient.addColorStop(1, 'transparent');
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(0, 0, this.width, this.height);
    }

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Update
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
      p.life++;

      // Lifecycle fade
      const lifeFraction = p.life / p.maxLife;
      const fadeFactor = lifeFraction < 0.1 ? lifeFraction * 10
        : lifeFraction > 0.8 ? (1 - lifeFraction) * 5
        : 1;

      // Wrap / respawn
      if (p.life >= p.maxLife || p.y < -20 || p.y > this.height + 20 || p.x < -20 || p.x > this.width + 20) {
        p.x = Math.random() * this.width;
        p.y = p.isEmber ? this.height + 10 : Math.random() * this.height;
        p.life = 0;
      }

      // Draw
      this.ctx.beginPath();
      if (p.isEmber) {
        // Ember: elongated ellipse
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        this.ctx.scale(1, 2);
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        this.ctx.restore();
      } else {
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      }
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.opacity * fadeFactor;
      this.ctx.fill();
    }

    this.ctx.globalAlpha = 1;
    this.animationFrameId = requestAnimationFrame(this.render);
  };

  public destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
