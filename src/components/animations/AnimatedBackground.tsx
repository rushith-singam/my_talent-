import { useEffect, useRef, useState } from 'react';
import FloatingNodes from './FloatingNodes';
import DataFlow from './DataFlow';

/**
 * "Intelligent Talent Flow" — Global background animation system.
 * Variants control animation intensity per screen type.
 *
 * Variants:
 *  - landing:    HIGH intensity (gradients + nodes + data flow)
 *  - auth:       LOW intensity (soft gradient only)
 *  - dashboard:  VERY LOW intensity (faint gradient + minimal nodes)
 *  - ai:         MEDIUM intensity (gradient + nodes + signals)
 *  - upload:     MEDIUM intensity (gradient + nodes)
 *  - matching:   MEDIUM intensity (gradient + nodes + data flow)
 *  - interview:  LOW intensity (soft gradient)
 *  - success:    LOW intensity (soft gradient + gentle pulse)
 *  - minimal:    NO animation (static background)
 */

type Variant =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'candidate'
  | 'recruiter'
  | 'employer'
  | 'ai'
  | 'upload'
  | 'matching'
  | 'interview'
  | 'success'
  | 'minimal';

type AnimatedBackgroundProps = {
  variant?: Variant;
  accent?: string;
};

const COLORS = {
  base: '#05070d',
  blobA: 'rgba(32, 78, 160, 0.55)',
  blobB: 'rgba(20, 120, 180, 0.40)',
  blobC: 'rgba(86, 64, 170, 0.32)',
  blobD: 'rgba(14, 52, 110, 0.45)',
  glow: 'rgba(40, 110, 200, 0.18)',
  particle: '120, 180, 240',
  particleLine: '120, 180, 240',
  flow: '90, 150, 220',
  cursor: 'rgba(80, 150, 230, 0.10)',
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  alpha: number;
  phase: number;
  depth: number;
};

type FlowPath = {
  p0: { x: number; y: number };
  p1: { x: number; y: number };
  p2: { x: number; y: number };
  p3: { x: number; y: number };
  offset: number;
  speed: number;
  alpha: number;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function AnimatedBackground({ variant = 'dashboard', accent }: AnimatedBackgroundProps) {
  const reduced = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1180px)');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const cursorTarget = useRef<{ x: number; y: number } | null>(null);
  const cursorPos = useRef<{ x: number; y: number } | null>(null);
  const rafId = useRef<number | null>(null);

  // Determine intensity based on variant
  const intensity = (() => {
    switch (variant) {
      case 'landing': return { particles: 42, flows: 4, blobs: true, cursor: true, nodes: true, dataFlow: true };
      case 'auth': return { particles: 14, flows: 1, blobs: true, cursor: false, nodes: false, dataFlow: false };
      case 'dashboard': return { particles: 18, flows: 1, blobs: true, cursor: false, nodes: false, dataFlow: false };
      case 'candidate': return { particles: 22, flows: 2, blobs: true, cursor: false, nodes: true, dataFlow: true };
      case 'recruiter': return { particles: 22, flows: 2, blobs: true, cursor: false, nodes: true, dataFlow: true };
      case 'employer': return { particles: 20, flows: 2, blobs: true, cursor: false, nodes: true, dataFlow: false };
      case 'ai': return { particles: 30, flows: 3, blobs: true, cursor: false, nodes: true, dataFlow: true };
      case 'upload': return { particles: 24, flows: 2, blobs: true, cursor: false, nodes: true, dataFlow: false };
      case 'matching': return { particles: 30, flows: 3, blobs: true, cursor: false, nodes: true, dataFlow: true };
      case 'interview': return { particles: 16, flows: 1, blobs: true, cursor: false, nodes: false, dataFlow: false };
      case 'success': return { particles: 12, flows: 0, blobs: true, cursor: false, nodes: false, dataFlow: false };
      case 'minimal': return { particles: 0, flows: 0, blobs: false, cursor: false, nodes: false, dataFlow: false };
      default: return { particles: 18, flows: 1, blobs: true, cursor: false, nodes: false, dataFlow: false };
    }
  })();

  const showNodes = intensity.nodes && !reduced && !isMobile;
  const showDataFlow = intensity.dataFlow && !reduced && !isMobile;

  // Cursor glow (landing only)
  useEffect(() => {
    if (reduced || isMobile || !intensity.cursor) return;

    const onMove = (e: MouseEvent) => {
      cursorTarget.current = { x: e.clientX, y: e.clientY };
      if (!cursorPos.current) cursorPos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const el = cursorRef.current;
    if (!el) return;

    const tick = () => {
      if (cursorTarget.current && cursorPos.current) {
        cursorPos.current.x += (cursorTarget.current.x - cursorPos.current.x) * 0.06;
        cursorPos.current.y += (cursorTarget.current.y - cursorPos.current.y) * 0.06;
        el.style.transform = `translate3d(${cursorPos.current.x - 300}px, ${cursorPos.current.y - 300}px, 0)`;
      }
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [reduced, isMobile, intensity.cursor]);

  // Canvas particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let flows: FlowPath[] = [];
    let running = true;
    let frame = 0;

    const targetParticleCount = () => {
      if (reduced) return 0;
      if (isMobile) return Math.min(intensity.particles, 10);
      if (isTablet) return Math.min(intensity.particles, 20);
      return intensity.particles;
    };

    const targetFlowCount = () => {
      if (reduced) return 0;
      if (isMobile) return 0;
      return intensity.flows;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
      initFlows();
    };

    const initParticles = () => {
      const count = targetParticleCount();
      particles = [];
      for (let i = 0; i < count; i++) {
        const depth = Math.random() * 0.6 + 0.4;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.12 * depth,
          vy: (Math.random() - 0.5) * 0.12 * depth,
          r: (Math.random() * 1.4 + 0.5) * depth,
          baseAlpha: Math.random() * 0.35 + 0.15,
          alpha: 0,
          phase: Math.random() * Math.PI * 2,
          depth,
        });
      }
    };

    const initFlows = () => {
      const count = targetFlowCount();
      flows = [];
      for (let i = 0; i < count; i++) {
        const leftToRight = Math.random() > 0.3;
        const startX = leftToRight ? -0.05 : 1.05;
        const endX = leftToRight ? 1.05 : -0.05;
        flows.push({
          p0: { x: startX, y: 0.2 + Math.random() * 0.6 },
          p1: { x: 0.25 + Math.random() * 0.2, y: Math.random() },
          p2: { x: 0.55 + Math.random() * 0.2, y: Math.random() },
          p3: { x: endX, y: 0.2 + Math.random() * 0.6 },
          offset: Math.random() * 1000,
          speed: 0.15 + Math.random() * 0.2,
          alpha: 0.05 + Math.random() * 0.05,
        });
      }
    };

    const bezier = (t: number, p0: number, p1: number, p2: number, p3: number) => {
      const u = 1 - t;
      return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
    };

    const drawFlows = () => {
      for (const f of flows) {
        const steps = 60;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const x = bezier(t, f.p0.x, f.p1.x, f.p2.x, f.p3.x) * width;
          const y = bezier(t, f.p0.y, f.p1.y, f.p2.y, f.p3.y) * height;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${COLORS.flow}, ${f.alpha})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 18]);
        ctx.lineDashOffset = -f.offset;
        ctx.stroke();
        ctx.setLineDash([]);

        const t = ((f.offset / 200) % 1 + 1) % 1;
        const px = bezier(t, f.p0.x, f.p1.x, f.p2.x, f.p3.x) * width;
        const py = bezier(t, f.p0.y, f.p1.y, f.p2.y, f.p3.y) * height;
        ctx.beginPath();
        ctx.arc(px, py, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS.flow}, ${f.alpha * 2.2})`;
        ctx.fill();

        f.offset += f.speed;
      }
    };

    const drawParticles = () => {
      const maxDist = 130;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.008;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        p.alpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(p.phase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS.particle}, ${p.alpha})`;
        ctx.fill();
      }

      const n = particles.length;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxDist * maxDist) {
            const d = Math.sqrt(d2);
            const lineAlpha = (1 - d / maxDist) * 0.12 * Math.min(a.alpha, b.alpha);
            if (lineAlpha > 0.002) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(${COLORS.particleLine}, ${lineAlpha})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }
    };

    const render = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      drawFlows();
      drawParticles();
      frame = requestAnimationFrame(render);
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        frame = requestAnimationFrame(render);
      } else if (frame) {
        cancelAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    render();

    return () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced, isMobile, isTablet, intensity.particles, intensity.flows]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ background: COLORS.base }}
    >
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 120% at 50% 0%, #0a1224 0%, #06080f 55%, #04060b 100%)',
        }}
      />

      {/* Animated blobs */}
      {!reduced && intensity.blobs && (
        <div className="absolute inset-0">
          <div
            className="absolute rounded-full blob blob-a"
            style={{
              width: '46vw',
              height: '46vw',
              top: '-12vw',
              left: '-8vw',
              background: `radial-gradient(circle, ${COLORS.blobA} 0%, transparent 65%)`,
              filter: 'blur(60px)',
            }}
          />
          <div
            className="absolute rounded-full blob blob-b"
            style={{
              width: '40vw',
              height: '40vw',
              top: '10vh',
              right: '-10vw',
              background: `radial-gradient(circle, ${COLORS.blobB} 0%, transparent 65%)`,
              filter: 'blur(70px)',
            }}
          />
          <div
            className="absolute rounded-full blob blob-c"
            style={{
              width: '38vw',
              height: '38vw',
              bottom: '-14vw',
              left: '18vw',
              background: `radial-gradient(circle, ${COLORS.blobC} 0%, transparent 65%)`,
              filter: 'blur(80px)',
            }}
          />
          <div
            className="absolute rounded-full blob blob-d"
            style={{
              width: '34vw',
              height: '34vw',
              bottom: '-8vw',
              right: '12vw',
              background: `radial-gradient(circle, ${COLORS.blobD} 0%, transparent 65%)`,
              filter: 'blur(60px)',
            }}
          />
        </div>
      )}

      {/* Central glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(60% 50% at 50% 40%, ${COLORS.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Canvas particle system */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Intelligent nodes (landing, ai, matching, candidate, recruiter) */}
      {showNodes && <FloatingNodes count={variant === 'landing' ? 8 : 5} accent={accent} />}

      {/* Data flow lines (landing, ai, matching, candidate, recruiter) */}
      {showDataFlow && <DataFlow accent={accent} />}

      {/* Cursor glow (landing only) */}
      {!reduced && !isMobile && intensity.cursor && (
        <div
          ref={cursorRef}
          className="absolute top-0 left-0 pointer-events-none"
          style={{
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${COLORS.cursor} 0%, transparent 60%)`,
            willChange: 'transform',
          }}
        />
      )}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(100% 100% at 50% 50%, transparent 55%, rgba(4,6,11,0.55) 100%)',
        }}
      />
    </div>
  );
}