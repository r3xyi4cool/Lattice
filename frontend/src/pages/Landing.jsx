import { Link } from 'react-router-dom'
import React, { useEffect, useMemo, useRef, useState } from 'react';
import ThemeSwitcher from '../components/ThemeSwitcher';
import { useTheme } from '../context/ThemeContext';

const seeded = (seed) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function Landing() {
  const [cursor, setCursor] = useState(null);
  const containerRef = useRef(null);
  const [dims, setDims] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));
  const { colors } = useTheme();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDims({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };

    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Generate dense network nodes & tight connections spanning the entire page
  const { nodes, connections } = useMemo(() => {
    const cellSize = 110;
    const pad = 24;
    const cols = Math.ceil((dims.width + pad * 2) / cellSize) + 1;
    const rows = Math.ceil((dims.height + pad * 2) / cellSize) + 1;
    const generatedNodes = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const jx = (seeded(c * 31 + r * 17 + 1) - 0.5) * (cellSize * 0.72);
        const jy = (seeded(c * 19 + r * 43 + 7) - 0.5) * (cellSize * 0.72);
        generatedNodes.push([
          -pad + c * cellSize + jx,
          -pad + r * cellSize + jy,
        ]);
      }
    }

    const maxDist = cellSize * 1.48;
    const generatedConnections = [];
    for (let i = 0; i < generatedNodes.length; i++) {
      for (let j = i + 1; j < generatedNodes.length; j++) {
        const dx = generatedNodes[i][0] - generatedNodes[j][0];
        const dy = generatedNodes[i][1] - generatedNodes[j][1];
        if (dx * dx + dy * dy <= maxDist * maxDist) {
          generatedConnections.push([i, j]);
        }
      }
    }

    return { nodes: generatedNodes, connections: generatedConnections };
  }, [dims.width, dims.height]);

  // Track mouse position in 1:1 page pixel coordinates
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)] transition-colors duration-300"
      onPointerMove={handleMouseMove}
      onPointerLeave={() => setCursor(null)}
    >

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0">

        {/* Ambient theme glow */}
        <div
          className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] opacity-15"
          style={{ backgroundColor: colors.accent }}
        />

        <div
          className="absolute -left-40 top-20 h-80 w-80 rounded-full blur-[110px] opacity-10"
          style={{ backgroundColor: colors.accent }}
        />

        <div
          className="absolute -right-40 bottom-10 h-80 w-80 rounded-full blur-[110px] opacity-15"
          style={{ backgroundColor: colors.accent }}
        />

        {/* INTERACTIVE NETWORK */}
        <svg
          viewBox={`0 0 ${dims.width} ${dims.height}`}
          className="absolute inset-0 h-full w-full"
        >

          <defs>
            <radialGradient id="networkGlow">
              <stop offset="0%" stopColor={colors.accent} stopOpacity="0.9" />
              <stop offset="100%" stopColor={colors.accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Permanent Network Connections */}
          {connections.map(([start, end], index) => (
            <line
              key={index}
              x1={nodes[start][0]}
              y1={nodes[start][1]}
              x2={nodes[end][0]}
              y2={nodes[end][1]}
              stroke={colors.accent}
              strokeWidth="0.9"
              className="network-line"
              style={{
                animationDelay: `${(index % 20) * 0.15}s`
              }}
            />
          ))}

          {/* MOUSE TO NODE CONNECTIONS */}
          {cursor && nodes.map(([x, y], index) => {
            const distance = Math.sqrt(
              (cursor.x - x) ** 2 +
              (cursor.y - y) ** 2
            );

            if (distance > 180) return null;

            const opacity = 1 - distance / 180;

            return (
              <g key={`cursor-${index}`}>
                <line
                  x1={cursor.x}
                  y1={cursor.y}
                  x2={x}
                  y2={y}
                  stroke={colors.accent}
                  strokeWidth="1.4"
                  opacity={opacity}
                />

                <circle
                  cx={x}
                  cy={y}
                  r="7"
                  fill="url(#networkGlow)"
                  opacity={opacity}
                />

                <circle
                  cx={x}
                  cy={y}
                  r="3.2"
                  fill={colors.text}
                  opacity={opacity}
                />
              </g>
            );
          })}

          {/* CURSOR GLOW */}
          {cursor && (
            <g>
              <circle
                cx={cursor.x}
                cy={cursor.y}
                r="18"
                fill="none"
                stroke={colors.accent}
                strokeWidth="1"
                opacity="0.6"
              />

              <circle
                cx={cursor.x}
                cy={cursor.y}
                r="4"
                fill={colors.text}
              />

              <circle
                cx={cursor.x}
                cy={cursor.y}
                r="26"
                fill="url(#networkGlow)"
              />
            </g>
          )}

          {/* NETWORK NODES */}
          {nodes.map(([x, y], index) => (
            <g key={index}>

              <circle
                cx={x}
                cy={y}
                r="9"
                fill="url(#networkGlow)"
                className="node-glow"
                style={{
                  animationDelay: `${(index % 15) * 0.2}s`
                }}
              />

              <circle
                cx={x}
                cy={y}
                r="2.2"
                fill={colors.accent}
                className="network-node"
                style={{
                  animationDelay: `${(index % 15) * 0.2}s`
                }}
              />

            </g>
          ))}

        </svg>

        {/* FLOATING DATA PARTICLES */}
        {Array.from({ length: 55 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full data-particle"
            style={{
              backgroundColor: colors.accent,
              boxShadow: `0 0 10px ${colors.accent}`,
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${(i % 12) * 0.45}s`
            }}
          />
        ))}

      </div>

      {/* ANIMATIONS */}
      <style>{`
        .network-node {
          animation: nodePulse 2.5s ease-in-out infinite;
        }

        .node-glow {
          animation: glowPulse 3s ease-in-out infinite;
        }

        .network-line {
          stroke-dasharray: 6 10;
          animation: lineFlow 4s linear infinite;
          opacity: 0.24;
        }

        .data-particle {
          animation: particleMove 6s ease-in-out infinite alternate;
        }

        @keyframes nodePulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.85;
          }
        }

        @keyframes lineFlow {
          to {
            stroke-dashoffset: -32;
          }
        }

        @keyframes particleMove {
          0% {
            transform: translate(0, 0);
            opacity: 0.2;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(35px, -45px);
            opacity: 0.3;
          }
        }
      `}</style>

      {/* MAIN CONTENT */}
      <div className="relative z-10">

        {/* HEADER */}
        <nav className="flex items-center justify-between px-8 py-7 md:px-16">
    <link
    href="https://fonts.googleapis.com/css2?family=Bitcount+Grid+Double:wght@100..900&display=swap"
     rel="stylesheet"
    />
    <h1
  className="text-2xl text-[var(--accent)] tracking-widest"
  style={{
    fontFamily: "'Bitcount Grid Double', monospace",
    fontWeight: 200,
    textShadow: `0 0 12px ${colors.accentGlow}`
  }}
>
  LATTICE
</h1>

<div className="flex items-center gap-3">
  <ThemeSwitcher />
  <Link
    to="/login"
    className="px-6 py-2 rounded-lg border border-[var(--accent)]/70 text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition"
  >
    Login
  </Link>
</div>


        </nav>

        {/* HERO SECTION */}
        <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

          {/* STATUS */}
          <div className="mb-8 flex items-center gap-3 rounded-full border border-[var(--accent-border)] bg-[var(--surface-glass)] px-5 py-2.5 backdrop-blur-md">

            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />

            <span className="text-xs font-medium tracking-[0.2em] text-[var(--accent)]">
              SECURE NETWORK 
            </span>

          </div>

          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)] md:text-sm">
            Post-Quantum Cryptography
          </p>

          {/* MAIN HEADING */}
          <h2 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">

           Security Beyond the

            <span className="mt-2 block bg-gradient-to-r from-[var(--accent)] via-[var(--accent-light)] to-[var(--accent)] bg-clip-text text-transparent">
           Limits of Tomorrow
            </span>

          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
            Experience a new standard of secure communication
            powered by post-quantum cryptography.
          </p>

          {/* GET STARTED */}
          <button className="mt-10 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] px-10 py-4 font-semibold shadow-[0_0_35px_var(--accent-glow)] transition duration-300 hover:scale-105 hover:bg-[var(--accent-hover)] hover:text-[var(--accent-contrast)] hover:shadow-[0_0_45px_var(--accent-glow-strong)]">
            Get Started →
          </button>

          {/* NETWORK STATUS */}
          <div className="mt-20 flex flex-wrap justify-center gap-6 text-xs tracking-widest text-[var(--text-muted)] md:gap-10">

            <div>
              <span className="text-[var(--accent)]">●</span> NETWORK NODES
            </div>

            <div>
              <span className="text-[var(--accent)]">●</span> ENCRYPTED CHANNEL
            </div>

            <div>
              <span className="text-[var(--accent)]">●</span> QUANTUM READY
            </div>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="relative border-t border-[var(--border)] py-7 text-center text-sm text-[var(--text-subtle)]">
          © 2026 LATTICE. Secure Communication for the Future.
        </footer>

      </div>

    </div>
  );
}

export default Landing;
