// Paper confetti on one canvas over the page. `burst` is a number: every
// change fires a new volley (big: a clean session; small: a streak or a
// typed answer that got everything). Skipped under reduced motion.
import React, { useEffect, useRef } from 'react';

const COLORS = ['#6d4aff', '#2fb67c', '#ffb020', '#ff5d73', '#2b9bf4', '#f2e8cf'];

export default function Confetti({ burst, size = 'big', origin }) {
  const canvas = useRef(null);
  const parts = useRef([]);
  const frame = useRef(0);

  useEffect(() => {
    if (!burst || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const c = canvas.current;
    const dpr = window.devicePixelRatio || 1;
    const fit = () => {
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
    };
    fit();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const big = size === 'big';
    const n = big ? 180 : 40;
    const from = origin ?? (big ? null : { x: w / 2, y: h * 0.55 });
    for (let i = 0; i < n; i++) {
      // big: two cannons from the bottom corners; small: one pop from `from`
      const left = i % 2 === 0;
      const x = from ? from.x : left ? 0 : w;
      const y = from ? from.y : h;
      const angle = from
        ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6
        : (left ? -Math.PI / 3 : (-2 * Math.PI) / 3) + (Math.random() - 0.5) * 0.7;
      const speed = (from ? 6 : 13) + Math.random() * (from ? 5 : 9);
      parts.current.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        w: 5 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        tilt: Math.random() * Math.PI,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        life: 0,
      });
    }
    const ctx = c.getContext('2d');
    const step = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      parts.current = parts.current.filter((p) => p.y < h + 40 && p.life < 320);
      for (const p of parts.current) {
        p.life++;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.28;
        p.x += p.vx + Math.sin(p.life / 9) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        p.tilt += 0.12;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.tilt)); // the paper turning over
        ctx.globalAlpha = Math.min(1, (320 - p.life) / 60);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      frame.current = parts.current.length ? requestAnimationFrame(step) : 0;
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(step);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a volley per `burst`, not per render
  }, [burst]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 1000 }}
    />
  );
}
