"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  rotation: number;
  vRot: number;
  scale: number;
  life: number;
  maxLife: number;
  isStar: boolean;
}

export default function HeroTitleAnimated() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const canvas = canvasRef.current;
    const flash = flashRef.current;
    const container = containerRef.current;

    if (!title || !subtitle || !canvas || !flash || !container) return;

    // Respect user reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      title.style.opacity = "1";
      subtitle.style.opacity = "0.9";
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resizeCanvas();

    const particles: Sparkle[] = [];
    const colors = ["#ffffff", "#fa9764", "#ffd2a8", "#f0e4d1", "#ff8c52"];

    function drawStar(
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      spikes: number,
      outerRadius: number,
      innerRadius: number
    ) {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      context.beginPath();
      context.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        context.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        context.lineTo(x, y);
        rot += step;
      }
      context.lineTo(cx, cy - outerRadius);
      context.closePath();
    }

    // Spawns sparkles along the shooting star wand path
    function spawnTrailSparkle(px: number, py: number) {
      const count = Math.floor(Math.random() * 3) + 2;
      for (let i = 0; i < count; i++) {
        const spreadAngle = Math.random() * Math.PI * 2;
        const spreadDist = Math.random() * 6;
        particles.push({
          x: px + Math.cos(spreadAngle) * spreadDist,
          y: py + Math.sin(spreadAngle) * spreadDist,
          vx: (Math.random() - 0.5) * 1.5,
          vy: Math.random() * 1.2 + 0.3,
          size: Math.random() * 5 + 3,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.15,
          scale: 1,
          life: 0,
          maxLife: Math.random() * 32 + 26,
          isStar: Math.random() > 0.4,
        });
      }
    }

    // Spawns the central explosive burst of stars upon impact
    function spawnImpactBurst(originX: number, originY: number) {
      const count = 50;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 2;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 2.5,
          size: Math.random() * 9 + 4,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.25,
          scale: 1,
          life: 0,
          maxLife: Math.random() * 45 + 35,
          isStar: Math.random() > 0.3,
        });
      }
    }

    // Wand motion state
    const wand = {
      progress: 0,
      active: false,
      visible: false,
      currentX: 0,
      currentY: 0,
    };

    // Cubic Bezier calculation for the shooting star arc
    function getBezierPoint(t: number, p0: number[], p1: number[], p2: number[], p3: number[]) {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;

      const x = uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0];
      const y = uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1];
      return [x, y];
    }

    let animId: number;
    let isLoopRunning = true;

    function renderFrame() {
      if (!ctx || !canvas || !container) return;
      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Render wand comet tip & trail if active
      if (wand.visible) {
        const p0 = [rect.width * 0.08, rect.height * 0.2];
        const p1 = [rect.width * 0.35, -rect.height * 0.05];
        const p2 = [rect.width * 0.85, rect.height * 0.15];
        const p3 = [rect.width * 0.5, rect.height * 0.42];

        const [wx, wy] = getBezierPoint(wand.progress, p0, p1, p2, p3);
        wand.currentX = wx;
        wand.currentY = wy;

        // Emit trail particles
        if (wand.active) {
          spawnTrailSparkle(wx, wy);
        }

        // Draw the glowing wand comet head
        ctx.save();
        ctx.shadowColor = "#fa9764";
        ctx.shadowBlur = 18;

        // Outer glow
        ctx.fillStyle = "rgba(250, 151, 100, 0.4)";
        ctx.beginPath();
        ctx.arc(wx, wy, 12, 0, Math.PI * 2);
        ctx.fill();

        // Core bright spark
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(wx, wy, 4, 0, Math.PI * 2);
        ctx.fill();

        // Mini 4-point cross star at the tip
        drawStar(ctx, wx, wy, 4, 10, 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.restore();
      }

      // Render all sparkles (trail + burst)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07; // gravity
        p.vx *= 0.96; // air drag
        p.vy *= 0.96;
        p.rotation += p.vRot;
        p.life++;

        p.alpha = Math.max(0, 1 - p.life / p.maxLife);
        p.scale = Math.max(0, 1 - p.life / p.maxLife);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;

        if (p.isStar) {
          drawStar(ctx, 0, 0, 4, p.size * p.scale, (p.size * p.scale) / 3.2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, (p.size * p.scale) / 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      if (isLoopRunning || particles.length > 0 || wand.visible) {
        animId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    // Master Shooting Star Wand Timeline
    const tl = gsap.timeline({
      delay: 0.15,
      onComplete: () => {
        isLoopRunning = false;
      },
    });

    // Step 1: Start wand flight
    tl.call(() => {
      wand.visible = true;
      wand.active = true;
    });

    // Wand swoops across the sky in a fluid curved arc (smooth, graceful speed: 0.95s)
    tl.to(wand, {
      progress: 1,
      duration: 0.95,
      ease: "power2.inOut",
    });

    // Step 2: Impact moment at the center!
    tl.call(() => {
      wand.active = false;
      wand.visible = false;
      const rect = container.getBoundingClientRect();
      spawnImpactBurst(rect.width * 0.5, rect.height * 0.42);
    });

    // Radiant flash halo explosion at impact
    tl.fromTo(
      flash,
      {
        opacity: 0,
        scale: 0.3,
      },
      {
        opacity: 0.95,
        scale: 1.6,
        duration: 0.18,
        ease: "power2.out",
      }
    ).to(flash, {
      opacity: 0,
      scale: 2.4,
      duration: 0.35,
      ease: "power2.in",
    });

    // Title pops into existence 0.1s after the explosion
    tl.fromTo(
      title,
      {
        opacity: 0,
        scale: 0.92,
        filter: "blur(14px) brightness(2.2)",
        textShadow:
          "0 0 30px #fa9764, 0 0 60px #fa9764, 0 0 100px rgba(250,151,100,0.8)",
      },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px) brightness(1)",
        textShadow: "0 0 0px transparent",
        duration: 0.75,
        ease: "power3.out",
      },
      "+=0.05"
    );

    // Subtitle cursive fade-in with soft enchanted glow
    tl.fromTo(
      subtitle,
      {
        opacity: 0,
        y: 16,
        filter: "blur(8px)",
      },
      {
        opacity: 0.9,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power2.out",
      },
      "-=0.35"
    );

    return () => {
      isLoopRunning = false;
      cancelAnimationFrame(animId);
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center text-center px-4 w-full select-none"
    >
      {/* Particle Canvas for Shooting Star Trail & Impact Burst */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible"
        aria-hidden="true"
      />

      {/* Magic Strike Flash Halo */}
      <div
        ref={flashRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 md:w-[32rem] h-72 sm:h-96 md:h-[32rem] rounded-full bg-gradient-radial from-[#fa9764]/70 via-[#fa9764]/20 to-transparent blur-2xl z-10"
        style={{ opacity: 0 }}
      />

      {/* Main Native HTML Title in 100% Crisp Original Gambarino Font */}
      <h1
        ref={titleRef}
        className="text-7xl md:text-8xl lg:text-[14rem] font-normal tracking-wider text-primary uppercase leading-[0.9] select-none text-center will-change-transform z-10"
        style={{ opacity: 0 }}
      >
        MADAME <br />MERLIN
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="font-italianno text-3xl sm:text-4xl md:text-5xl text-[#f0e4d1]/90 mt-10 sm:mt-12 will-change-transform z-10"
        style={{ opacity: 0 }}
      >
        Maquilleuse, Coiffeuse et Styliste artistique à Toulouse
      </p>
    </div>
  );
}
