import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SareeAnimationProps {
  className?: string;
}

export const SareeAnimation: React.FC<SareeAnimationProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = container.clientWidth || window.innerWidth);
    let height = (canvas.height = container.clientHeight || window.innerHeight);

    let resizeAnimationFrameId: number | null = null;
    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth || window.innerWidth;
      height = canvas.height = container.clientHeight || window.innerHeight;
    };

    const resizeObserver = new ResizeObserver(() => {
      if (resizeAnimationFrameId !== null) {
        cancelAnimationFrame(resizeAnimationFrameId);
      }
      resizeAnimationFrameId = requestAnimationFrame(() => {
        handleResize();
      });
    });
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    // GSAP animated wave state
    const waveState = {
      phase: 0,
      amplitudeMult: 1,
      mouseX: width / 2,
      mouseY: height / 2,
    };

    // Continuous GSAP tween for wave movement
    const phaseTween = gsap.to(waveState, {
      phase: Math.PI * 100,
      duration: 280,
      ease: 'none',
      repeat: -1,
    });

    // GSAP pulsing ease for dynamic wave amplitude
    const ampTween = gsap.to(waveState, {
      amplitudeMult: 1.25,
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      gsap.to(waveState, {
        mouseX: e.clientX - rect.left,
        mouseY: e.clientY - rect.top,
        duration: 0.7,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Zari gold dust particles initialized with GSAP shimmer
    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.8,
      opacity: Math.random() * 0.6 + 0.2,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4 - 0.15,
    }));

    particles.forEach((pt) => {
      gsap.to(pt, {
        opacity: Math.random() * 0.75 + 0.25,
        duration: Math.random() * 2 + 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // GSAP Ticker animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const currentPhase = waveState.phase;
      const currentAmp = waveState.amplitudeMult;

      // 5 Silk Drapery & Zari Threads flowing around and across the name
      const layers = [
        {
          yRatio: 0.18,
          amplitude: 40 * currentAmp,
          speedMult: 0.85,
          color1: 'rgba(140, 120, 81, 0.12)',
          color2: 'rgba(229, 213, 192, 0.25)',
          strokeColor: 'rgba(140, 120, 81, 0.65)',
          zariColor: 'rgba(229, 213, 192, 0.85)',
          lineWidth: 2.2,
        },
        {
          yRatio: 0.35,
          amplitude: 55 * currentAmp,
          speedMult: 1.15,
          color1: 'rgba(214, 197, 176, 0.15)',
          color2: 'rgba(140, 120, 81, 0.22)',
          strokeColor: 'rgba(140, 120, 81, 0.75)',
          zariColor: 'rgba(242, 237, 231, 0.90)',
          lineWidth: 2.6,
        },
        {
          yRatio: 0.52,
          amplitude: 60 * currentAmp,
          speedMult: 0.8,
          color1: 'rgba(140, 120, 81, 0.18)',
          color2: 'rgba(242, 237, 231, 0.30)',
          strokeColor: 'rgba(140, 120, 81, 0.80)',
          zariColor: 'rgba(229, 213, 192, 0.95)',
          lineWidth: 2.8,
        },
        {
          yRatio: 0.68,
          amplitude: 48 * currentAmp,
          speedMult: 1.05,
          color1: 'rgba(214, 197, 176, 0.14)',
          color2: 'rgba(140, 120, 81, 0.20)',
          strokeColor: 'rgba(140, 120, 81, 0.65)',
          zariColor: 'rgba(229, 213, 192, 0.80)',
          lineWidth: 2.2,
        },
        {
          yRatio: 0.85,
          amplitude: 38 * currentAmp,
          speedMult: 0.75,
          color1: 'rgba(140, 120, 81, 0.12)',
          color2: 'rgba(229, 213, 192, 0.22)',
          strokeColor: 'rgba(140, 120, 81, 0.55)',
          zariColor: 'rgba(242, 237, 231, 0.75)',
          lineWidth: 2.0,
        },
      ];

      layers.forEach((layer) => {
        const startY = height * layer.yRatio;
        const p = currentPhase * layer.speedMult;

        const cp1x = width * 0.28;
        const cp1y = startY + Math.sin(p) * layer.amplitude + (waveState.mouseY - height / 2) * 0.06;

        const cp2x = width * 0.72;
        const cp2y = startY + Math.cos(p * 1.15) * (layer.amplitude * 1.15) - (waveState.mouseX - width / 2) * 0.05;

        const endX = width;
        const endY = startY + Math.sin(p * 0.85) * (layer.amplitude * 0.85);

        // Soft Silk Drapery Fill
        ctx.beginPath();
        ctx.moveTo(0, startY);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
        ctx.lineTo(width, startY + 70);
        ctx.bezierCurveTo(cp2x, cp2y + 70, cp1x, cp1y + 70, 0, startY + 70);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, startY - 20, width, startY + 90);
        grad.addColorStop(0, layer.color1);
        grad.addColorStop(0.5, layer.color2);
        grad.addColorStop(1, 'rgba(252, 250, 247, 0)');
        ctx.fillStyle = grad;
        ctx.fill();

        // Main Silk Thread Wave Line
        ctx.beginPath();
        ctx.moveTo(0, startY);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
        ctx.strokeStyle = layer.strokeColor;
        ctx.lineWidth = layer.lineWidth;
        ctx.stroke();

        // Parallel Fine Metallic Zari Thread Line
        ctx.beginPath();
        ctx.moveTo(0, startY + 10);
        ctx.bezierCurveTo(cp1x, cp1y + 10, cp2x, cp2y + 10, endX, endY + 10);
        ctx.strokeStyle = layer.zariColor;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      });

      // Render Floating Zari Dust Particles
      particles.forEach((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;

        if (pt.y > height + 10) pt.y = -10;
        if (pt.y < -10) pt.y = height + 10;
        if (pt.x > width + 10) pt.x = -10;
        if (pt.x < -10) pt.x = width + 10;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140, 120, 81, ${pt.opacity})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#8C7851';
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    gsap.ticker.add(render);

    return () => {
      gsap.ticker.remove(render);
      phaseTween.kill();
      ampTween.kill();
      particles.forEach((pt) => gsap.killTweensOf(pt));
      if (resizeAnimationFrameId !== null) {
        cancelAnimationFrame(resizeAnimationFrameId);
      }
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden pointer-events-none ${className}`}>
      {/* GSAP Driven Interactive Silk Saree Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block opacity-95" />
    </div>
  );
};


