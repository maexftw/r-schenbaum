import React, { useEffect, useRef } from 'react';

interface Node {
  x: number; y: number;
  vx: number; vy: number;
  power: boolean; // "power node" = larger, brighter
  pulsePhase: number;
}

interface LightningBolt {
  segments: { x: number; y: number }[];
  branches: { segments: { x: number; y: number }[]; life: number }[];
  life: number;
  maxLife: number;
}

interface ArcPulse {
  n1: Node; n2: Node;
  t: number; // 0→1 progress along the line
  speed: number;
}

function jitterPath(x1: number, y1: number, x2: number, y2: number, jitter: number, steps: number) {
  const pts: { x: number; y: number }[] = [{ x: x1, y: y1 }];
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    pts.push({
      x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter,
      y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * jitter,
    });
  }
  pts.push({ x: x2, y: y2 });
  return pts;
}

export function ElectricalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nodes: Node[] = [];
    const NUM_NODES = 80;
    const NUM_POWER = 6;
    const CONNECT_DIST = 200;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // Seed nodes — a few are "power" nodes
    for (let i = 0; i < NUM_NODES; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        power: i < NUM_POWER,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const bolts: LightningBolt[] = [];
    const pulses: ArcPulse[] = [];

    let frame = 0;
    let boltTimer = 0;
    let globalFlash = 0; // 0..1 for a brief full-canvas flash

    const spawnBolt = () => {
      // Pick a power node or random node as source
      const powerNodes = nodes.filter(n => n.power);
      const src = powerNodes[Math.floor(Math.random() * powerNodes.length)] || nodes[Math.floor(Math.random() * nodes.length)];
      // Pick a target that's not too close
      const candidates = nodes.filter(n => {
        if (n === src) return false;
        const dx = n.x - src.x, dy = n.y - src.y;
        const d = Math.sqrt(dx*dx + dy*dy);
        return d > 80 && d < CONNECT_DIST * 2;
      });
      if (candidates.length === 0) return;
      const dst = candidates[Math.floor(Math.random() * candidates.length)];

      const maxLife = 18 + Math.random() * 14;
      const segs = jitterPath(src.x, src.y, dst.x, dst.y, 22, 8);

      // 1-2 branches off the main bolt
      const branches = [];
      const branchCount = Math.floor(Math.random() * 3);
      for (let b = 0; b < branchCount; b++) {
        const bi = 2 + Math.floor(Math.random() * (segs.length - 3));
        const bSrc = segs[bi];
        const bDst = {
          x: bSrc.x + (Math.random() - 0.5) * 120,
          y: bSrc.y + (Math.random() - 0.5) * 120,
        };
        branches.push({
          segments: jitterPath(bSrc.x, bSrc.y, bDst.x, bDst.y, 14, 4),
          life: maxLife * 0.7,
        });
      }

      bolts.push({ segments: segs, branches, life: maxLife, maxLife });
      globalFlash = 0.6;

      // Also spawn an arc pulse
      if (Math.random() < 0.6) {
        pulses.push({ n1: src, n2: dst, t: 0, speed: 0.04 + Math.random() * 0.03 });
      }
    };

    const drawGlowLine = (pts: { x: number; y: number }[], alpha: number, width: number, color: string) => {
      if (pts.length < 2) return;
      // outer glow pass
      ctx.save();
      ctx.shadowBlur = 16;
      ctx.shadowColor = color;
      ctx.strokeStyle = color.replace('1)', `${alpha * 0.4})`);
      ctx.lineWidth = width * 2.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      // bright core
      ctx.shadowBlur = 6;
      ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.85})`;
      ctx.lineWidth = width * 0.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Global flash overlay
      if (globalFlash > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(0,156,223,${globalFlash * 0.08})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
        globalFlash = Math.max(0, globalFlash - 0.06);
      }

      // Draw connections between nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n.x - n2.x, dy = n.y - n2.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < CONNECT_DIST) {
            const a = (1 - dist / CONNECT_DIST) * (n.power || n2.power ? 0.25 : 0.12);
            ctx.save();
            ctx.shadowBlur = n.power || n2.power ? 8 : 0;
            ctx.shadowColor = 'rgba(0,156,223,0.5)';
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(0,156,223,${a})`;
            ctx.lineWidth = n.power || n2.power ? 1.2 : 0.7;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        n.pulsePhase += 0.04;
        const pulse = 0.6 + 0.4 * Math.sin(n.pulsePhase);

        if (n.power) {
          // Power node: big glow ring
          ctx.save();
          ctx.shadowBlur = 24;
          ctx.shadowColor = 'rgba(0,156,223,0.9)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 5 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,200,255,${0.9 * pulse})`;
          ctx.fill();
          // outer ring
          ctx.beginPath();
          ctx.arc(n.x, n.y, 10 + 4 * pulse, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,156,223,${0.3 * pulse})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.shadowBlur = 8;
          ctx.shadowColor = 'rgba(0,156,223,0.6)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2 + pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,156,223,${0.55 * pulse})`;
          ctx.fill();
          ctx.restore();
        }

        // Move node
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      }

      // Draw lightning bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        const alpha = (b.life / b.maxLife);
        drawGlowLine(b.segments, alpha, 2.5, 'rgba(0,200,255,1)');
        for (const br of b.branches) {
          const ba = (br.life / b.maxLife) * 0.65;
          drawGlowLine(br.segments, ba, 1.5, 'rgba(0,180,255,1)');
          br.life -= 1;
        }
        b.life -= 1;
        if (b.life <= 0) bolts.splice(i, 1);
      }

      // Draw arc pulses (bright dot travelling along a connection)
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const x = p.n1.x + (p.n2.x - p.n1.x) * p.t;
        const y = p.n1.y + (p.n2.y - p.n1.y) * p.t;
        const tail = Math.max(0, p.t - 0.12);
        const tx = p.n1.x + (p.n2.x - p.n1.x) * tail;
        const ty = p.n1.y + (p.n2.y - p.n1.y) * tail;

        ctx.save();
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'rgba(0,220,255,0.9)';
        // tail
        const grad = ctx.createLinearGradient(tx, ty, x, y);
        grad.addColorStop(0, 'rgba(0,156,223,0)');
        grad.addColorStop(1, 'rgba(0,220,255,0.9)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();
        // head dot
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200,240,255,0.95)';
        ctx.fill();
        ctx.restore();
      }

      // Spawn bolts on timer
      boltTimer++;
      const boltInterval = 45 + Math.random() * 30; // ~1.5-2.5s at 30fps
      if (boltTimer > boltInterval) {
        boltTimer = 0;
        spawnBolt();
        // occasionally fire a second bolt right after
        if (Math.random() < 0.3) setTimeout(spawnBolt, 120);
      }

      frame++;
    };

    let lastTime = 0;
    const targetFps = 30;
    const interval = 1000 / targetFps;
    let animId: number;

    const animate = (time: number) => {
      animId = requestAnimationFrame(animate);
      const delta = time - lastTime;
      if (delta > interval) {
        lastTime = time - (delta % interval);
        draw();
      }
    };

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
