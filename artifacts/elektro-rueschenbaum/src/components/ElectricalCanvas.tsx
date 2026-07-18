import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function ElectricalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nodes: Node[] = [];
    const numNodes = 60;
    const connectionDistance = 180;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
      });
    }

    let lightningTimer = 0;
    const lightningLines: { n1: Node; n2: Node; life: number }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const node2 = nodes[j];
          const dx = node.x - node2.x;
          const dy = node.y - node2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(node2.x, node2.y);
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.15 * (1 - dist / connectionDistance)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      lightningTimer++;
      if (lightningTimer > 90) { // ~3 seconds at 30fps
        lightningTimer = 0;
        const n1 = nodes[Math.floor(Math.random() * nodes.length)];
        let n2 = nodes[Math.floor(Math.random() * nodes.length)];
        // find a connected node preferably
        const nearby = nodes.filter(n => {
          if (n === n1) return false;
          const dx = n1.x - n.x;
          const dy = n1.y - n.y;
          return Math.sqrt(dx*dx + dy*dy) < connectionDistance;
        });
        if (nearby.length > 0) {
          n2 = nearby[Math.floor(Math.random() * nearby.length)];
          lightningLines.push({ n1, n2, life: 1 });
        }
      }

      for (let i = lightningLines.length - 1; i >= 0; i--) {
        const l = lightningLines[i];
        ctx.beginPath();
        ctx.moveTo(l.n1.x, l.n1.y);
        // Add some jitter for lightning effect
        const midX = (l.n1.x + l.n2.x) / 2 + (Math.random() - 0.5) * 20;
        const midY = (l.n1.y + l.n2.y) / 2 + (Math.random() - 0.5) * 20;
        ctx.lineTo(midX, midY);
        ctx.lineTo(l.n2.x, l.n2.y);
        ctx.strokeStyle = `rgba(245, 158, 11, ${l.life})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        l.life -= 0.05; // Fade out
        if (l.life <= 0) {
          lightningLines.splice(i, 1);
        }
      }
    };

    let lastTime = 0;
    const targetFps = 30;
    const interval = 1000 / targetFps;
    let animationFrameId: number;

    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);
      const deltaTime = time - lastTime;
      if (deltaTime > interval) {
        lastTime = time - (deltaTime % interval);
        draw();
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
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
