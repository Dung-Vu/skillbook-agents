"use client";

import React, { useEffect, useRef } from "react";

interface SunlightParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
  maxAlpha: number;
}

export function TahoeBackground(): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    // ----------------------------------------------------
    // 1. Water Ripples SVG Animation (feTurbulence update)
    // ----------------------------------------------------
    let rippleFrameId: number;
    let waveCount = 0;
    const baseFreqX = 0.005;
    const baseFreqY = 0.015;
    let isWaterAnimating = true;

    const animateRipples = (): void => {
      if (!isWaterAnimating) return;

      waveCount += 0.035; // wave movement speed
      if (turbulenceRef.current) {
        // Vary the frequencies in a subtle sine wave loop to generate continuous, organic lake movement
        const freqX = baseFreqX + Math.sin(waveCount * 0.4) * 0.0005;
        const freqY = baseFreqY + Math.cos(waveCount * 0.3) * 0.0012;
        
        turbulenceRef.current.setAttribute(
          "baseFrequency",
          `${freqX.toFixed(6)} ${freqY.toFixed(6)}`
        );
      }

      rippleFrameId = requestAnimationFrame(animateRipples);
    };

    animateRipples();

    // ----------------------------------------------------
    // 2. Sunlight Dust Particles (Canvas overlay)
    // ----------------------------------------------------
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let canvasFrameId: number;
    let isVisible = true;
    let isPaused = false;
    let isLoopRunning = false;

    const particles: SunlightParticle[] = [];
    const maxParticles = 18;

    const initParticles = (width: number, height: number): void => {
      if (particles.length >= maxParticles) return;
      const count = maxParticles - particles.length;
      for (let i = 0; i < count; i++) {
        const maxA = Math.random() * 0.25 + 0.05;
        particles.push({
          x: Math.random() * width,
          y: height * 0.35 + Math.random() * height * 0.65, // concentrate over the water/cove area
          vx: Math.random() * 0.15 + 0.05, // drift slowly rightwards
          vy: (Math.random() - 0.5) * 0.08 - 0.04, // slight floating drift
          size: Math.random() * 2 + 0.8,
          alpha: Math.random() * maxA,
          alphaSpeed: Math.random() * 0.002 + 0.0008,
          maxAlpha: maxA,
        });
      }
    };

    const handleResize = (): void => {
      const rect = canvas.getBoundingClientRect();
      const newWidth = rect.width;
      const newHeight = rect.height;
      if (newWidth === 0 || newHeight === 0) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = newWidth * dpr;
      canvas.height = newHeight * dpr;
      ctx.scale(dpr, dpr);

      initParticles(newWidth, newHeight);
    };

    let resizeTimeout: NodeJS.Timeout | null = null;
    const debouncedResize = (): void => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(handleResize, 150);
    };

    window.addEventListener("resize", debouncedResize);
    handleResize();

    const drawParticles = (): void => {
      if (!ctx || !canvas) return;

      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaSpeed;

        // Pulse alpha up and down
        if (p.alpha >= p.maxAlpha || p.alpha <= 0) {
          p.alphaSpeed = -p.alphaSpeed;
        }

        // Keep alpha clamped
        p.alpha = Math.max(0, Math.min(p.maxAlpha, p.alpha));

        // Reset particle if out of bounds
        if (p.x > width || p.y < height * 0.3 || p.y > height) {
          const maxA = Math.random() * 0.25 + 0.05;
          particles[idx] = {
            x: 0,
            y: height * 0.35 + Math.random() * height * 0.65,
            vx: Math.random() * 0.15 + 0.05,
            vy: (Math.random() - 0.5) * 0.08 - 0.04,
            size: Math.random() * 2 + 0.8,
            alpha: 0,
            alphaSpeed: Math.random() * 0.002 + 0.0008,
            maxAlpha: maxA,
          };
        }

        // Draw golden sunlight speck
        ctx.fillStyle = `rgba(253, 224, 71, ${p.alpha})`;
        ctx.shadowColor = "rgba(253, 224, 71, 0.4)";
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow
      });

      if (isLoopRunning) {
        canvasFrameId = requestAnimationFrame(drawParticles);
      }
    };

    const startLoop = (): void => {
      if (!isLoopRunning && isVisible && !isPaused) {
        isLoopRunning = true;
        canvasFrameId = requestAnimationFrame(drawParticles);
      }
      isWaterAnimating = true;
    };

    const stopLoop = (): void => {
      if (isLoopRunning) {
        cancelAnimationFrame(canvasFrameId);
        isLoopRunning = false;
      }
      isWaterAnimating = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Event listeners to handle global page transition pause request (Playwright tests compatibility)
    const handleCanvasPause = (): void => {
      isPaused = true;
      stopLoop();
      if (typeof window !== "undefined") {
        (window as any).__canvasPaused = true;
      }
    };

    const handleCanvasResume = (): void => {
      isPaused = false;
      startLoop();
      if (typeof window !== "undefined") {
        (window as any).__canvasPaused = false;
      }
    };

    window.addEventListener("canvas-pause", handleCanvasPause);
    window.addEventListener("canvas-resume", handleCanvasResume);

    // Trigger canvas running
    const startTimeout = setTimeout(() => {
      if (isVisible && !isPaused) {
        startLoop();
      }
    }, 150);

    return () => {
      clearTimeout(startTimeout);
      if (resizeTimeout) clearTimeout(resizeTimeout);
      cancelAnimationFrame(rippleFrameId);
      window.removeEventListener("resize", debouncedResize);
      window.removeEventListener("canvas-pause", handleCanvasPause);
      window.removeEventListener("canvas-resume", handleCanvasResume);
      observer.disconnect();
      stopLoop();
    };
  }, []);

  return (
    <div 
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-[#030014]"
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    >
      {/* 1. SVG Displacement Filter Definition */}
      <svg className="hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <filter id="lake-ripples" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            ref={turbulenceRef}
            type="fractalNoise"
            baseFrequency="0.005 0.015"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="4.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* 2. Static Background Layer (Bầu trời, núi tuyết, phong cảnh nền) */}
      <img
        src="/images/tahoe-bg.jpg"
        alt="Lake Tahoe Background Static"
        className="fixed inset-0 w-screen h-screen object-cover pointer-events-none filter brightness-[0.65] contrast-[1.05]"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      />

      {/* 3. Water-Only Dynamic Ripple Layer (Only the lake area is animated using CSS clip-path) */}
      <div
        className="fixed inset-0 w-screen h-screen pointer-events-none overflow-hidden"
        style={{
          // Clip to only contain the water region (below 43% height of the screen)
          clipPath: "polygon(0 43%, 100% 43%, 100% 100%, 0 100%)",
          filter: "url(#lake-ripples) brightness(0.65) contrast(1.05)",
          willChange: "transform, filter",
          transform: "translateZ(0)"
        }}
      >
        <img
          src="/images/tahoe-bg.jpg"
          alt="Lake Tahoe Water Ripples"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </div>

      {/* 4. Sunlight Speck Particles (Canvas overlay for depth) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-screen h-screen pointer-events-none z-10"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      />
    </div>
  );
}

export default TahoeBackground;
