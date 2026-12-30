import { useEffect, useRef } from 'react';

interface ArcSegment {
  points: { x: number; y: number }[];
  life: number;
  maxLife: number;
  width: number;
  color: string;
}

/**
 * Refined High-Voltage Micro-Lightning Canvas
 * - Desktop: emits crisp, hair-thin electric-blue arcs ONLY while the pointer is moving (zero idle flicker)
 * - Mobile / Click: emits a clean, restrained radial micro-discharge burst on tap/click
 */
export default function LightningCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const arcs: ArcSegment[] = [];
    let lastX = -1000;
    let lastY = -1000;
    let lastSpawnTime = 0;

    const buildBoltPoints = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      jitter: number,
      segments = 5
    ): { x: number; y: number }[] => {
      const pts: { x: number; y: number }[] = [{ x: x1, y: y1 }];
      for (let i = 1; i < segments; i++) {
        const t = i / segments;
        const bx = x1 + (x2 - x1) * t;
        const by = y1 + (y2 - y1) * t;
        const spread = jitter * Math.sin(t * Math.PI);
        pts.push({
          x: bx + (Math.random() - 0.5) * spread,
          y: by + (Math.random() - 0.5) * spread,
        });
      }
      pts.push({ x: x2, y: y2 });
      return pts;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();

      if (lastX > -500) {
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);

        // Only emit a subtle hairline arc when pointer moves purposefully
        if (dist > 14 && now - lastSpawnTime > 48) {
          lastSpawnTime = now;
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.4;
          const len = Math.min(26, Math.max(12, dist * 0.55));
          const tx = x + Math.cos(angle) * len;
          const ty = y + Math.sin(angle) * len;

          arcs.push({
            points: buildBoltPoints(x, y, tx, ty, 6, 5),
            life: 1,
            maxLife: 1,
            width: 0.9,
            color: '#004EA2',
          });

          if (arcs.length > 24) {
            arcs.shift();
          }
        }
      }

      lastX = x;
      lastY = y;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const rays = e.pointerType === 'touch' ? 5 : 4;

      for (let i = 0; i < rays; i++) {
        const angle = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.45;
        const len = 18 + Math.random() * 18;
        const tx = x + Math.cos(angle) * len;
        const ty = y + Math.sin(angle) * len;

        arcs.push({
          points: buildBoltPoints(x, y, tx, ty, 8, 6),
          life: 1,
          maxLife: 1,
          width: 1.1,
          color: i % 2 === 0 ? '#004EA2' : '#0077C8',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        arc.life -= 0.075;
        if (arc.life <= 0) {
          arcs.splice(i, 1);
          continue;
        }

        const alpha = arc.life * 0.48;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Restrained Dongfang Blue hairline arc (zero neon glow)
        ctx.globalAlpha = alpha * 0.65;
        ctx.shadowBlur = 2;
        ctx.shadowColor = '#004EA2';
        ctx.strokeStyle = arc.color;
        ctx.lineWidth = arc.width * 1.3;
        ctx.beginPath();
        arc.points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();

        // Fine white-hot core filament
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#E0F2FE';
        ctx.lineWidth = arc.width * 0.65;
        ctx.stroke();

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
    />
  );
}
