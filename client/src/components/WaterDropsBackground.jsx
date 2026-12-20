import React, { useEffect, useRef } from 'react';

export default function WaterDropsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Responsive drop count for smooth 60fps on mobile & desktop
    const count = width < 640 ? 28 : 52;
    const drops = Array.from({ length: count }, () => createDrop(width, height, true));

    function createDrop(w, h, randomY = false) {
      const r = 2.2 + Math.random() * 5.8;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -r * 3,
        r,
        speed: 0.25 + (r / 8) * 0.75 + Math.random() * 0.25,
        drift: (Math.random() - 0.5) * 0.12,
        wobblePhase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.45,
      };
    }

    function drawRealisticDroplet(d) {
      const { x, y, r, opacity } = d;
      ctx.save();
      ctx.globalAlpha = opacity;

      // 1. Soft drop shadow beneath droplet (gives 3D lift off the Pink & White surface)
      ctx.beginPath();
      ctx.ellipse(x + r * 0.12, y + r * 0.28, r * 0.92, r * 1.08, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(157, 23, 77, 0.10)';
      ctx.fill();

      // 2. Refractive droplet body (darker top-left rim, bright caustic glow at bottom-right)
      ctx.beginPath();
      ctx.ellipse(x, y, r * 0.92, r * 1.08, 0, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(
        x - r * 0.28,
        y - r * 0.32,
        r * 0.08,
        x + r * 0.2,
        y + r * 0.25,
        r * 1.15
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
      grad.addColorStop(0.55, 'rgba(253, 242, 248, 0.15)');
      grad.addColorStop(0.85, 'rgba(244, 114, 182, 0.18)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.72)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle glass-edge rim
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.stroke();

      // 3. Crisp top-left specular light catch
      ctx.beginPath();
      ctx.ellipse(x - r * 0.3, y - r * 0.34, r * 0.26, r * 0.16, -0.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.fill();

      // 4. Tiny bottom-right caustic bounce highlight
      ctx.beginPath();
      ctx.arc(x + r * 0.28, y + r * 0.35, r * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fill();

      ctx.restore();
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (!prefersReducedMotion) {
          d.wobblePhase += 0.02;
          d.y += d.speed;
          d.x += d.drift + Math.sin(d.wobblePhase) * 0.08;

          if (d.y - d.r * 2 > height) {
            drops[i] = createDrop(width, height, false);
          }
        }
        drawRealisticDroplet(d);
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none"
    />
  );
}
