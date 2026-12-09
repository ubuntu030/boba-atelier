import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  hue: 'amber' | 'mist';
}

export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 22 : 42;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: i % 5 === 0 ? 2.2 + Math.random() * 2.2 : 0.8 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.14 + Math.random() * 0.28),
      alpha: 0.14 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      hue: i % 4 === 0 ? 'mist' : 'amber',
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(time * 0.0006 + p.phase) * 0.12;
        p.y += p.vy;

        if (p.y < -16) {
          p.y = height + 16;
          p.x = Math.random() * width;
        }
        if (p.x < -16) p.x = width + 16;
        if (p.x > width + 16) p.x = -16;

        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0014 + p.phase);
        const currentAlpha = p.alpha * twinkle;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.4);
        if (p.hue === 'amber') {
          grad.addColorStop(0, `rgba(229, 154, 70, ${currentAlpha})`);
          grad.addColorStop(0.5, `rgba(216, 168, 120, ${currentAlpha * 0.45})`);
          grad.addColorStop(1, 'rgba(216, 168, 120, 0)');
        } else {
          grad.addColorStop(0, `rgba(245, 233, 220, ${currentAlpha * 0.7})`);
          grad.addColorStop(1, 'rgba(245, 233, 220, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-85"
    />
  );
}
