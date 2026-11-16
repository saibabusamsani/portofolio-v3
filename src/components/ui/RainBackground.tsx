import { useEffect, useRef } from "react";

interface Drop { x: number; y: number; len: number; speed: number; alpha: number; land: number; color: string }
interface Ripple { x: number; y: number; r: number; max: number }

const COLORS = ["170,54,124", "140,120,255", "200,200,255"]; // pink, violet, soft white

/** Fixed full-screen canvas: slanted rain streaks that splash into ripples. */
export function RainBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    let drops: Drop[] = [];
    const ripples: Ripple[] = [];

    const spawn = (anywhere: boolean): Drop => ({
      x: Math.random() * (w + 100),
      y: anywhere ? Math.random() * h : -Math.random() * 200,
      len: 14 + Math.random() * 22,
      speed: 7 + Math.random() * 9,
      alpha: 0.12 + Math.random() * 0.3,
      land: h * (0.55 + Math.random() * 0.45),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops = Array.from({ length: Math.min(130, Math.floor(w / 9)) }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const d of drops) {
        d.y += d.speed; d.x -= d.speed * 0.12;
        ctx.strokeStyle = `rgba(${d.color},${d.alpha})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * 0.12, d.y - d.len);
        ctx.stroke();
        if (d.y >= d.land) {
          if (ripples.length < 40 && Math.random() < 0.6) ripples.push({ x: d.x, y: d.land, r: 1, max: 14 + Math.random() * 16 });
          Object.assign(d, spawn(false));
        }
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.45;
        const a = 1 - rp.r / rp.max;
        if (a <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(190,170,255,${a * 0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 size-full" />;
}
