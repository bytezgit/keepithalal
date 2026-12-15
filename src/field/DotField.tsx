import { useEffect, useRef } from 'react';

const SPACING = 30;
const REACH = 200;
const PUSH = 7;

export default function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let live = true;

    const target = { x: -1e4, y: -1e4 };
    const eased = { x: -1e4, y: -1e4, on: 0 };
    let inside = false;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      inside = true;
    };
    const onLeave = () => {
      inside = false;
    };

    const frame = () => {
      if (!live) return;

      const glow = inside ? 1 : 0;
      eased.on += (glow - eased.on) * 0.08;
      if (inside && eased.x < -1000) {
        eased.x = target.x;
        eased.y = target.y;
      }
      eased.x += (target.x - eased.x) * 0.2;
      eased.y += (target.y - eased.y) * 0.2;

      ctx.clearRect(0, 0, w, h);

      if (eased.on > 0.01) {
        const g = ctx.createRadialGradient(eased.x, eased.y, 0, eased.x, eased.y, REACH * 1.6);
        g.addColorStop(0, `rgba(255,255,255,${(0.07 * eased.on).toFixed(4)})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      const offX = (w - (cols - 1) * SPACING) / 2;
      const offY = (h - (rows - 1) * SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = offX + c * SPACING;
          let y = offY + r * SPACING;
          let radius = 0.9;
          let alpha = 0.16;

          if (eased.on > 0.01) {
            const dx = x - eased.x;
            const dy = y - eased.y;
            const d = Math.hypot(dx, dy);
            if (d < REACH) {
              const f = (1 - d / REACH) * eased.on;
              const eff = f * f;
              radius += eff * 1.8;
              alpha += eff * 0.8;
              if (d > 0.5) {
                x += (dx / d) * eff * PUSH;
                y += (dy / d) * eff * PUSH;
              }
            }
          }

          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      live = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="field" aria-hidden="true" />;
}
