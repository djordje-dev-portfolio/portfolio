import { useEffect, useRef } from "react";

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0, t = 0;

    // ── Types ────────────────────────────────────────────────────────────
    interface TwinkleStar { x: number; y: number; size: number; baseAlpha: number; speed: number; phase: number; vx: number; vy: number; }
    interface SpaceNode { x: number; y: number; z: number; }   // 3-D position

    let tStars: TwinkleStar[] = [];
    let nodes: SpaceNode[] = [];

    const TWINKLE_COUNT = 200;
    const NODE_COUNT    = 70;
    const SPEED         = 3.5;           // warp speed (z decrease per frame)
    const MAX_Z         = 900;
    const LINK_DIST     = 160;           // screen-space connect distance

    // ── helpers ──────────────────────────────────────────────────────────
    const rnd  = (a: number, b: number) => a + Math.random() * (b - a);
    const proj = (x: number, y: number, z: number) => ({
      sx: (x / z) * W * 0.5 + W / 2,
      sy: (y / z) * H * 0.5 + H / 2,
      scale: 1 - z / MAX_Z,
    });

    const makeNode = (randomZ = false): SpaceNode => ({
      x: rnd(-W * 0.7, W * 0.7),
      y: rnd(-H * 0.7, H * 0.7),
      z: randomZ ? rnd(10, MAX_Z) : MAX_Z,
    });

    const makeStar = (): TwinkleStar => ({
      x: Math.random() * W,
      y: Math.random() * H,
      size: rnd(0.3, 1.3),
      baseAlpha: rnd(0.06, 0.3),
      speed: rnd(0.004, 0.014),
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.06,
      vy: (Math.random() - 0.5) * 0.06,
    });

    // ── Init ─────────────────────────────────────────────────────────────
    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      tStars = Array.from({ length: TWINKLE_COUNT }, makeStar);
      nodes  = Array.from({ length: NODE_COUNT },   () => makeNode(true));
    };

    // ── Draw twinkling background stars ──────────────────────────────────
    const drawTwinkle = () => {
      tStars.forEach(s => {
        s.x += s.vx; s.y += s.vy;
        if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
        if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
        const a = s.baseAlpha * (0.4 + 0.6 * Math.sin(t * s.speed * 60 + s.phase));
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(210,228,255,${a})`;
        ctx!.fill();
      });
    };

    // ── Draw 3-D flying network ───────────────────────────────────────────
    const drawNetwork = () => {
      // Project all nodes to screen space
      const projected: Array<{ sx: number; sy: number; scale: number; alive: boolean }> = [];

      for (let i = 0; i < nodes.length; i++) {
        nodes[i].z -= SPEED;
        if (nodes[i].z <= 1) {
          nodes[i] = makeNode(false);   // respawn far away
        }
        const p = proj(nodes[i].x, nodes[i].y, nodes[i].z);
        // Cull off-screen nodes (don't draw, but keep them)
        const onScreen = p.sx > -60 && p.sx < W + 60 && p.sy > -60 && p.sy < H + 60;
        projected.push({ ...p, alive: onScreen });
      }

      // Draw connecting lines between nearby visible nodes
      for (let i = 0; i < projected.length; i++) {
        if (!projected[i].alive) continue;
        for (let j = i + 1; j < projected.length; j++) {
          if (!projected[j].alive) continue;
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            // opacity: stronger when close to viewer (high scale) AND close to each other
            const depthAlpha = (projected[i].scale + projected[j].scale) * 0.5;
            const a = (1 - dist / LINK_DIST) * depthAlpha * 0.55;
            ctx!.beginPath();
            ctx!.moveTo(projected[i].sx, projected[i].sy);
            ctx!.lineTo(projected[j].sx, projected[j].sy);
            ctx!.strokeStyle = `rgba(0,212,255,${a})`;
            ctx!.lineWidth = 0.7 * depthAlpha + 0.1;
            ctx!.stroke();
          }
        }
      }

      // Draw nodes (glowing dots)
      projected.forEach((p, i) => {
        if (!p.alive) return;
        const r = Math.max(0.3, p.scale * 2.8);
        const a = Math.min(1, p.scale * 1.3);

        // Soft glow halo
        const grad = ctx!.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 5);
        grad.addColorStop(0, `rgba(0,212,255,${a * 0.5})`);
        grad.addColorStop(1, `rgba(0,212,255,0)`);
        ctx!.beginPath();
        ctx!.arc(p.sx, p.sy, r * 5, 0, Math.PI * 2);
        ctx!.fillStyle = grad;
        ctx!.fill();

        // Core dot
        ctx!.beginPath();
        ctx!.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(0,212,255,${a})`;
        ctx!.fill();

        // Warp trail (line from previous position toward center)
        const prevZ = nodes[i].z + SPEED * 4;
        if (prevZ < MAX_Z) {
          const pp = proj(nodes[i].x, nodes[i].y, prevZ);
          ctx!.beginPath();
          ctx!.moveTo(p.sx, p.sy);
          ctx!.lineTo(pp.sx, pp.sy);
          ctx!.strokeStyle = `rgba(0,212,255,${a * 0.3})`;
          ctx!.lineWidth = r * 0.5;
          ctx!.stroke();
        }
      });
    };

    // ── Main loop ─────────────────────────────────────────────────────────
    const animate = () => {
      t++;
      ctx!.clearRect(0, 0, W, H);
      drawTwinkle();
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
      style={{ opacity: 0.9 }}
    />
  );
}
