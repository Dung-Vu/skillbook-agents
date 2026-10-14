"use client";

import React, { useEffect, useRef } from "react";

interface Wave {
  y: number;
  length: number;
  amplitude: number;
  frequency: number;
  phase: number;
  speed: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
}

export function OceanBackground(): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let isPaused = false;
    let isLoopRunning = false;

    // Define 3 wave layers with distinct speeds, colors, and amplitudes
    const waves: Wave[] = [
      {
        y: 0.85, // base vertical alignment (85% from top)
        length: 0.003,
        amplitude: 35,
        frequency: 0.01,
        phase: 0,
        speed: 0.005,
        color: "rgba(10, 15, 45, 0.4)", // deep navy bottom wave
      },
      {
        y: 0.88,
        length: 0.002,
        amplitude: 25,
        frequency: 0.015,
        phase: Math.PI / 3,
        speed: -0.008,
        color: "rgba(14, 28, 70, 0.35)", // slightly faster mid wave
      },
      {
        y: 0.9,
        length: 0.004,
        amplitude: 15,
        frequency: 0.02,
        phase: Math.PI / 1.5,
        speed: 0.012,
        color: "rgba(20, 40, 100, 0.3)", // turquoise/teal-tinted top wave
      },
    ];

    // Bioluminescent marine particles floating slowly upward
    const particles: Particle[] = [];
    const maxParticles = 25;

    const initParticles = (width: number, height: number) => {
      if (particles.length >= maxParticles) return;
      const count = maxParticles - particles.length;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: height * 0.7 + Math.random() * height * 0.3, // stay near bottom waves area
          vx: (Math.random() - 0.5) * 0.15,
          vy: -Math.random() * 0.2 - 0.1, // slowly float upwards
          size: Math.random() * 1.5 + 0.8,
          alpha: Math.random() * 0.5 + 0.1,
          alphaSpeed: Math.random() * 0.005 + 0.002,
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

    const draw = (): void => {
      if (!ctx || !canvas) return;

      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      // Clean canvas with deep dark ocean color
      ctx.fillStyle = "#030014";
      ctx.fillRect(0, 0, width, height);

      // Render static cyber grid in the background to preserve premium cyber feel
      ctx.strokeStyle = "rgba(99, 102, 241, 0.035)";
      ctx.lineWidth = 0.5;
      const gridSize = 45;
      
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Draw bioluminescent particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.alphaSpeed;

        // Reset particle if dead or out of bounds
        if (p.alpha <= 0 || p.y < height * 0.6) {
          particles[idx] = {
            x: Math.random() * width,
            y: height * 0.85 + Math.random() * height * 0.15,
            vx: (Math.random() - 0.5) * 0.15,
            vy: -Math.random() * 0.2 - 0.1,
            size: Math.random() * 1.5 + 0.8,
            alpha: Math.random() * 0.6 + 0.3,
            alphaSpeed: Math.random() * 0.004 + 0.002,
          };
        }

        ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Wave Layers
      waves.forEach((wave) => {
        ctx.fillStyle = wave.color;
        ctx.beginPath();

        const baseHeight = height * wave.y;

        ctx.moveTo(0, height);
        ctx.lineTo(0, baseHeight);

        for (let x = 0; x <= width; x += 5) {
          const y = baseHeight + Math.sin(x * wave.length + wave.phase) * wave.amplitude;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();

        // Increment wave phase for slow motion waving effect
        wave.phase += wave.speed;
      });

      if (isLoopRunning) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    const startLoop = (): void => {
      if (!isLoopRunning && isVisible && !isPaused) {
        isLoopRunning = true;
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    const stopLoop = (): void => {
      if (isLoopRunning) {
        cancelAnimationFrame(animationFrameId);
        isLoopRunning = false;
      }
    };

    // IntersectionObserver to pause drawing when tab is inactive or scrolled away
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

    // Initial delay trigger to match project spec delay loading
    const startTimeout = setTimeout(() => {
      if (isVisible && !isPaused) {
        startLoop();
      }
    }, 150);

    return () => {
      clearTimeout(startTimeout);
      if (resizeTimeout) clearTimeout(resizeTimeout);
      window.removeEventListener("resize", debouncedResize);
      window.removeEventListener("canvas-pause", handleCanvasPause);
      window.removeEventListener("canvas-resume", handleCanvasResume);
      observer.disconnect();
      stopLoop();
    };
  }, []);

  return (
    <div 
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0"
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    >
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-screen h-screen pointer-events-none z-0"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      />
    </div>
  );
}

export default OceanBackground;
