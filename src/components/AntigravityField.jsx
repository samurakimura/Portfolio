import React, { useRef, useEffect } from 'react';

/**
 * AntigravityField
 * A canvas-based ambient particle field: a wave-driven point cloud that
 * reacts to the cursor like a soft magnet. Built to the prop shape you
 * pasted for "Antigravity" — I didn't have that component's actual source,
 * so this is a from-scratch equivalent tuned to the same knobs.
 */
const AntigravityField = ({
  count = 220,
  magnetRadius = 140,
  ringRadius = 0,
  waveSpeed = 0.4,
  waveAmplitude = 14,
  particleSize = 2,
  lerpSpeed = 0.08,
  color = '#FF5A36',
  colors,
  autoAnimate = true,
  particleVariance = 1,
  rotationSpeed = 0,
  depthFactor = 1,
  pulseSpeed = 1.5,
  particleShape = 'circle',
  fieldStrength = 10
}) => {
  const palette = colors && colors.length ? colors : [color];
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const cx = width / 2;
      const cy = height / 2;
      particlesRef.current = Array.from({ length: count }, (_, i) => {
        let x, y;
        if (ringRadius > 0) {
          const angle = (i / count) * Math.PI * 2;
          const r = ringRadius + (Math.random() - 0.5) * ringRadius * 0.3;
          x = cx + Math.cos(angle) * r;
          y = cy + Math.sin(angle) * r;
        } else {
          x = Math.random() * width;
          y = Math.random() * height;
        }
        const depth = 0.4 + Math.random() * depthFactor;
        return {
          baseX: x,
          baseY: y,
          x,
          y,
          depth,
          size: particleSize * (1 - particleVariance * 0.5 + Math.random() * particleVariance),
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          color: palette[i % palette.length]
        };
      });
    };

    resize();
    seed();

    const onMove = e => {
      const rect = wrap.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
      mouse.current.active = true;
    };
    const onLeave = () => {
      mouse.current.active = false;
    };

    wrap.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseleave', onLeave);

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener('resize', onResize);

    let t = 0;

    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      particlesRef.current.forEach(p => {
        if (!reduceMotion) {
          const wave = Math.sin(t * waveSpeed + p.phase) * waveAmplitude * p.depth;
          let targetX = p.baseX + wave * 0.6;
          let targetY = p.baseY + Math.cos(t * waveSpeed * 0.8 + p.phase) * waveAmplitude * p.depth;

          if (mouse.current.active) {
            const dx = targetX - mouse.current.x;
            const dy = targetY - mouse.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            if (dist < magnetRadius) {
              const force = ((magnetRadius - dist) / magnetRadius) * fieldStrength;
              targetX += (dx / dist) * force;
              targetY += (dy / dist) * force;
            }
          }

          if (autoAnimate || mouse.current.active) {
            p.x += (targetX - p.x) * lerpSpeed;
            p.y += (targetY - p.y) * lerpSpeed;
          }
          p.rot += rotationSpeed * 0.02;
        }

        const pulse = reduceMotion ? 1 : 0.75 + Math.sin(t * pulseSpeed + p.phase) * 0.25;
        const r = Math.max(0.4, p.size * p.depth * pulse);
        const alpha = 0.25 + p.depth * 0.55;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;

        if (particleShape === 'capsule') {
          const len = r * 2.6;
          const rad = r * 0.6;
          ctx.beginPath();
          ctx.roundRect(-len / 2, -rad / 2, len, rad, rad / 2);
          ctx.fill();
        } else if (particleShape === 'square') {
          ctx.fillRect(-r / 2, -r / 2, r, r);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [
    count, magnetRadius, ringRadius, waveSpeed, waveAmplitude, particleSize,
    lerpSpeed, color, colors, autoAnimate, particleVariance, rotationSpeed,
    depthFactor, pulseSpeed, particleShape, fieldStrength
  ]);

  return (
    <div ref={wrapRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
};

export default AntigravityField;
