import { useEffect, useRef } from "react";

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;

    // ── Star types ──────────────────────────────────────────────────────
    interface Star { x: number; y: number; size: number; opacity: number; twinkleSpeed: number; twinkleOffset: number; vx: number; vy: number; }
    interface WarpStar { x: number; y: number; z: number; px: number; py: number; }
    interface NetNode { x: number; y: number; vx: number; vy: number; r: number; }

    let stars: Star[] = [];
    let warp: WarpStar[] = [];
    let nodes: NetNode[] = [];
    let t = 0;

    const STAR_COUNT  = 180;
    const WARP_COUNT  = 90;
    const NODE_COUNT  = 55;
    const MAX_LINK    = 130;

    // ── Init ────────────────────────────────────────────────────────────
    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      init();
    };

    const randBetween = (a: number, b: number) => a + Math.random() * (b - a);

    const init = () => {
      // Pale twinkling background stars
      stars = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        size: randBetween(0.3, 1.4),
        opacity: randBetween(0.05, 0.35),
        twinkleSpeed: randBetween(0.003, 0.012),
        twinkleOffset: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
      }));

      // Warp starfield — start from center, fly outward
      warp = Array.from({ length: WARP_COUNT }, () => makeWarpStar(true));

      // Network nodes
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: randBetween(1, 2.2),
      }));
    };

    const makeWarpStar = (randomStart = false): WarpStar => {
      const z = randomStart ? Math.random() * W : W;
      return { x: randBetween(-W / 2, W / 2), y: randBetween(-H / 2, H / 2), z, px: 0, py: 0 };
    };

    // ── Draw ────────────────────────────────────────────────────────────
    const drawStars = () => {
      stars.forEach(s => {
        // Drift slowly
        s.x += s.vx; s.y += s.vy;
        if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
        if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;

        // Twinkle
        const alpha = s.opacity * (0.5 + 0.5 * Math.sin(t * s.twinkleSpeed * 60 + s.twinkleOffset));
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        // Mix between white and pale blue
        const blue = Math.random() > 0.7;
        ctx!.fillStyle = blue
          ? `rgba(180, 210, 255, ${alpha})`
          : `rgba(220, 235, 255, ${alpha})`;
        ctx!.fill();
      });
    };

    const drawWarp = () => {
      const cx = W / 2, cy = H / 2;
      const speed = 6;

      warp.forEach(s => {
        s.px = (s.x / s.z) * W * 0.5 + cx;
        s.py = (s.y / s.z) * H * 0.5 + cy;
        s.z  -= speed;

        if (s.z <= 0 || s.px < -20 || s.px > W + 20 || s.py < -20 || s.py > H + 20) {
          Object.assign(s, makeWarpStar());
        }

        const nx = (s.x / s.z) * W * 0.5 + cx;
        const ny = (s.y / s.z) * H * 0.5 + cy;
        const size = Math.max(0.2, (1 - s.z / W) * 2.2);
        const alpha = Math.min(0.7, (1 - s.z / W) * 0.8);

        ctx!.beginPath();
        ctx!.moveTo(s.px, s.py);
        ctx!.lineTo(nx, ny);
        ctx!.strokeStyle = `rgba(200, 230, 255, ${alpha * 0.6})`;
        ctx!.lineWidth = size * 0.5;
        ctx!.stroke();

        ctx!.beginPath();
        ctx!.arc(nx, ny, size * 0.4, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(210, 235, 255, ${alpha})`;
        ctx!.fill();
      });
    };

    const drawNetwork = () => {
      // Update nodes
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx = -n.vx;
        if (n.y < 0 || n.y > H) n.vy = -n.vy;
      });

      // Draw lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_LINK) {
            const alpha = (1 - dist / MAX_LINK) * 0.38;
            ctx!.beginPath();
            ctx!.moveTo(nodes[i].x, nodes[i].y);
            ctx!.lineTo(nodes[j].x, nodes[j].y);
            ctx!.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach(n => {
        // Pulse radius
        const pulse = n.r + 0.4 * Math.sin(t * 0.04 + n.x * 0.01);
        const grad = ctx!.createRadialGradient(n.x, n.y, 0, n.x, n.y, pulse * 4);
        grad.addColorStop(0, "rgba(0,212,255,0.9)");
        grad.addColorStop(1, "rgba(0,212,255,0)");
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, pulse * 4, 0, Math.PI * 2);
        ctx!.fillStyle = grad;
        ctx!.fill();

        ctx!.beginPath();
        ctx!.arc(n.x, n.y, pulse, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(0,212,255,0.85)";
        ctx!.fill();
      });
    };

    const animate = () => {
      t++;
      ctx!.clearRect(0, 0, W, H);
      drawStars();
      drawWarp();
      drawNetwork();
      animId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.85 }}
    />
  );
}
