import { Link } from 'react-router-dom'
import React, { useState } from 'react';

function Landing() {
  const [cursor, setCursor] = useState(null);

  // Network node positions
  const nodes = [
    [80, 100], [220, 180], [350, 80], [480, 220],
    [620, 100], [780, 190], [920, 80], [1100, 170],
    [150, 380], [300, 500], [470, 390], [650, 530],
    [850, 390], [1020, 500], [1150, 370],
    [70, 650], [280, 700], [500, 650], [750, 720],
    [950, 650], [1130, 720]
  ];

  // Connections between existing nodes
  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
    [5, 6], [6, 7], [0, 8], [1, 8], [1, 9],
    [2, 10], [3, 10], [3, 11], [4, 11],
    [5, 12], [6, 12], [7, 14], [8, 9],
    [9, 10], [10, 11], [11, 12], [12, 13],
    [13, 14], [8, 15], [9, 16], [10, 17],
    [11, 17], [11, 18], [12, 19], [13, 19],
    [13, 20], [15, 16], [16, 17], [17, 18],
    [18, 19], [19, 20],
  ];

  // Track mouse position
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 1200,
      y: ((e.clientY - rect.top) / rect.height) * 800
    });
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#080D1B] text-white"
      onPointerMove={handleMouseMove}
      onPointerLeave={() => setCursor(null)}
    >

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0">

        {/* Ambient blue glow */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px]" />

        <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />

        {/* INTERACTIVE NETWORK */}
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >

          <defs>
            <radialGradient id="networkGlow">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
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
              stroke="#2563EB"
              strokeWidth="1"
              className="network-line"
              style={{
                animationDelay: `${index * 0.15}s`
              }}
            />
          ))}

          {/* MOUSE TO NODE CONNECTIONS */}
          {cursor && nodes.map(([x, y], index) => {
            const distance = Math.sqrt(
              (cursor.x - x) ** 2 +
              (cursor.y - y) ** 2
            );

            if (distance > 230) return null;

            const opacity = 1 - distance / 230;

            return (
              <g key={`cursor-${index}`}>
                <line
                  x1={cursor.x}
                  y1={cursor.y}
                  x2={x}
                  y2={y}
                  stroke="#22D3EE"
                  strokeWidth="1.5"
                  opacity={opacity}
                />

                <circle
                  cx={x}
                  cy={y}
                  r="8"
                  fill="url(#networkGlow)"
                  opacity={opacity}
                />

                <circle
                  cx={x}
                  cy={y}
                  r="4"
                  fill="#67E8F9"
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
                r="20"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="1"
                opacity="0.6"
              />

              <circle
                cx={cursor.x}
                cy={cursor.y}
                r="5"
                fill="#67E8F9"
              />

              <circle
                cx={cursor.x}
                cy={cursor.y}
                r="30"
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
                r="14"
                fill="url(#networkGlow)"
                className="node-glow"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              />

              <circle
                cx={x}
                cy={y}
                r="3"
                fill="#67E8F9"
                className="network-node"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              />

            </g>
          ))}

        </svg>

        {/* FLOATING DATA PARTICLES */}
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-cyan-300 data-particle"
            style={{
              left: `${(i * 47) % 100}%`,
              top: `${(i * 31) % 100}%`,
              animationDelay: `${i * 0.5}s`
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
          stroke-dasharray: 8 12;
          animation: lineFlow 4s linear infinite;
          opacity: 0.35;
        }

        .data-particle {
          animation: particleMove 6s ease-in-out infinite alternate;
          box-shadow: 0 0 12px #22d3ee;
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
            opacity: 0.9;
          }
        }

        @keyframes lineFlow {
          to {
            stroke-dashoffset: -40;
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
  className="text-2xl text-cyan-400 tracking-widest"
  style={{
    fontFamily: "'Bitcount Grid Double', monospace",
    fontWeight: 200,
    textShadow: "0 0 12px rgba(34,211,238,0.6)"
  }}
>
  LATTICE
</h1>
          
<Link
  to="/login"
  className="px-6 py-2 rounded-lg border border-cyan-500 text-white hover:bg-blue-600 transition"
>
  Login
</Link>


        </nav>

        {/* HERO SECTION */}
        <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

          {/* STATUS */}
          <div className="mb-8 flex items-center gap-3 rounded-full border border-cyan-400/30 bg-blue-950/50 px-5 py-2.5 backdrop-blur-md">

            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

            <span className="text-xs font-medium tracking-[0.2em] text-cyan-300">
              SECURE NETWORK 
            </span>

          </div>

          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-blue-400 md:text-sm">
            Post-Quantum Cryptography
          </p>

          {/* MAIN HEADING */}
          <h2 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">

           Security Beyond the

            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
           Limits of Tomorrow
            </span>

          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Experience a new standard of secure communication
            powered by post-quantum cryptography.
          </p>

          {/* GET STARTED */}
          <button className="mt-10 rounded-lg bg-blue-600 px-10 py-4 font-semibold shadow-[0_0_35px_rgba(37,99,235,0.45)] transition duration-300 hover:scale-105 hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_45px_rgba(34,211,238,0.5)]">
            Get Started →
          </button>

          {/* NETWORK STATUS */}
          <div className="mt-20 flex flex-wrap justify-center gap-6 text-xs tracking-widest text-gray-500 md:gap-10">

            <div>
              <span className="text-cyan-400">●</span> NETWORK NODES
            </div>

            <div>
              <span className="text-cyan-400">●</span> ENCRYPTED CHANNEL
            </div>

            <div>
              <span className="text-cyan-400">●</span> QUANTUM READY
            </div>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="relative border-t border-blue-900/40 py-7 text-center text-sm text-gray-500">
          © 2026 LATTICE. Secure Communication for the Future.
        </footer>

      </div>

    </div>
  );
}

export default Landing;
