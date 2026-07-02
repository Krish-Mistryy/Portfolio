import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Region {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  glow: string;
  description: string;
  tech: string[];
  terrain: string;
  quest: string;
}

const REGIONS: Region[] = [
  {
    id: "trackly",
    name: "Trackly City",
    x: 280,
    y: 220,
    color: "#00D4FF",
    glow: "rgba(0,212,255,0.5)",
    description: "A sprawling analytics metropolis with real-time data streams flowing through its streets.",
    tech: ["React.js", "Node.js", "MongoDB"],
    terrain: "Urban",
    quest: "Trackly",
  },
  {
    id: "react-kingdom",
    name: "React Kingdom",
    x: 480,
    y: 140,
    color: "#61DAFB",
    glow: "rgba(97,218,251,0.5)",
    description: "The great kingdom of component-based architecture, where UIs are born and states are managed.",
    tech: ["React.js", "TypeScript", "Tailwind"],
    terrain: "Kingdom",
    quest: "Interactive Portfolio",
  },
  {
    id: "opengl",
    name: "OpenGL Mountains",
    x: 680,
    y: 190,
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.5)",
    description: "Treacherous peaks where only those who master vertex shaders and matrix transformations may pass.",
    tech: ["C++", "OpenGL", "GLSL"],
    terrain: "Mountains",
    quest: "Vanguard Protocol",
  },
  {
    id: "python-forest",
    name: "Python Forest",
    x: 350,
    y: 360,
    color: "#10B981",
    glow: "rgba(16,185,129,0.5)",
    description: "An ancient forest dense with libraries and scripts. The serpent language reigns supreme here.",
    tech: ["Python", "Flask", "NumPy"],
    terrain: "Forest",
    quest: "Secure Image Steganography Tool",
  },
  {
    id: "database-dungeon",
    name: "Database Dungeon",
    x: 580,
    y: 360,
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.5)",
    description: "A deep dungeon of structured queries and document collections. Data is currency in this realm.",
    tech: ["MongoDB", "MySQL", "SQL"],
    terrain: "Dungeon",
    quest: "Expense Tracker",
  },
];

// SVG path connections between regions
const CONNECTIONS = [
  { from: "trackly", to: "react-kingdom" },
  { from: "react-kingdom", to: "opengl" },
  { from: "trackly", to: "python-forest" },
  { from: "python-forest", to: "database-dungeon" },
  { from: "opengl", to: "database-dungeon" },
  { from: "react-kingdom", to: "python-forest" },
];

const TERRAIN_ICONS: Record<string, string> = {
  Urban: "🏙",
  Kingdom: "👑",
  Mountains: "⛰",
  Forest: "🌲",
  Dungeon: "⚔",
};

export function WorldMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const regionMap = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

  return (
    <div
      className="w-full h-full overflow-hidden relative"
      style={{ background: "linear-gradient(135deg, #050505 0%, #020810 100%)" }}
    >
      <div className="relative z-10 h-full flex flex-col p-4 md:p-8 overflow-y-auto lg:overflow-hidden">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 shrink-0">
          <div style={{ fontSize: "10px", letterSpacing: "0.4em", color: "#10B981", textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 4 }}>
            // WORLD MAP
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "22px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", lineHeight: 1 }}>
            Project Territories
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6 flex-1 lg:min-h-0">
          {/* Map SVG */}
          <div
            className="flex-1 rounded-2xl overflow-hidden relative min-h-[300px] lg:min-h-0"
            style={{
              background: "rgba(255,255,255,0.01)",
              border: "1px solid rgba(255,255,255,0.06)",
              backdropFilter: "blur(16px)",
            }}
          >
            <svg
              viewBox="0 0 900 520"
              className="w-full h-full"
              style={{ display: "block" }}
            >
              <defs>
                <filter id="mapGlow">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="regionGlow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="mapBg" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(0,20,40,0.8)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.95)" />
                </radialGradient>
              </defs>

              {/* Map background */}
              <rect width="900" height="520" fill="url(#mapBg)" />

              {/* Grid pattern */}
              {Array.from({ length: 20 }, (_, i) => (
                <line
                  key={`hg-${i}`}
                  x1="0" y1={i * 26} x2="900" y2={i * 26}
                  stroke="rgba(0,212,255,0.03)"
                  strokeWidth="1"
                />
              ))}
              {Array.from({ length: 36 }, (_, i) => (
                <line
                  key={`vg-${i}`}
                  x1={i * 25} y1="0" x2={i * 25} y2="520"
                  stroke="rgba(0,212,255,0.03)"
                  strokeWidth="1"
                />
              ))}

              {/* Terrain shapes */}
              {/* Northern mountains range */}
              <path
                d="M550 80 L580 50 L610 80 L640 45 L670 75 L700 55 L730 80 L760 60 L790 85 L800 100 L540 100 Z"
                fill="rgba(139,92,246,0.08)"
                stroke="rgba(139,92,246,0.15)"
                strokeWidth="1"
              />

              {/* Western forest blob */}
              <ellipse cx="200" cy="340" rx="80" ry="55" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
              <ellipse cx="250" cy="370" rx="60" ry="40" fill="rgba(16,185,129,0.05)" />
              <ellipse cx="180" cy="370" rx="50" ry="35" fill="rgba(16,185,129,0.05)" />

              {/* Eastern dungeon area */}
              <rect x="520" y="310" width="140" height="90" rx="12" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.1)" strokeWidth="1" />

              {/* River path */}
              <path
                d="M150 200 Q250 220 300 260 Q350 300 380 360"
                fill="none"
                stroke="rgba(0,212,255,0.15)"
                strokeWidth="2"
                strokeDasharray="8 6"
              />

              {/* Fog at edges */}
              <radialGradient id="fogGrad" cx="50%" cy="50%" r="50%">
                <stop offset="60%" stopColor="transparent" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.7)" />
              </radialGradient>
              <rect width="900" height="520" fill="url(#fogGrad)" />

              {/* Connections */}
              {CONNECTIONS.map(({ from, to }, idx) => {
                const r1 = regionMap[from];
                const r2 = regionMap[to];
                const isActive = hovered === from || hovered === to;
                return (
                  <motion.line
                    key={idx}
                    x1={r1.x}
                    y1={r1.y}
                    x2={r2.x}
                    y2={r2.y}
                    stroke={isActive ? "#00D4FF" : "rgba(0,212,255,0.2)"}
                    strokeWidth={isActive ? 2 : 1}
                    strokeDasharray={isActive ? "none" : "6 4"}
                    filter={isActive ? "url(#regionGlow)" : undefined}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                  />
                );
              })}

              {/* Region markers */}
              {REGIONS.map((region, idx) => {
                const isHovered = hovered === region.id;
                return (
                  <motion.g
                    key={region.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + idx * 0.1, type: "spring" }}
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setHovered(region.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Outer glow ring */}
                    <motion.circle
                      cx={region.x}
                      cy={region.y}
                      r={isHovered ? 30 : 22}
                      fill="none"
                      stroke={region.color}
                      strokeWidth="1"
                      strokeOpacity={0.3}
                      animate={{ r: isHovered ? [28, 34, 28] : [20, 24, 20] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Glow blob */}
                    <circle
                      cx={region.x}
                      cy={region.y}
                      r={18}
                      fill={region.color}
                      opacity={isHovered ? 0.25 : 0.12}
                      filter="url(#mapGlow)"
                    />

                    {/* Main dot */}
                    <circle
                      cx={region.x}
                      cy={region.y}
                      r={isHovered ? 10 : 7}
                      fill={region.color}
                      filter="url(#regionGlow)"
                      style={{ transition: "r 0.2s" }}
                    />

                    {/* Pulse ring */}
                    <motion.circle
                      cx={region.x}
                      cy={region.y}
                      r={12}
                      fill="none"
                      stroke={region.color}
                      strokeWidth="1"
                      animate={{ r: [12, 28, 12], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: idx * 0.5 }}
                    />

                    {/* Label */}
                    <text
                      x={region.x}
                      y={region.y - 18}
                      textAnchor="middle"
                      fill={isHovered ? "#ffffff" : region.color}
                      style={{
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        fontSize: isHovered ? 12 : 10,
                        fontWeight: 700,
                        transition: "all 0.2s",
                        textShadow: `0 0 10px ${region.color}`,
                      }}
                    >
                      {region.name}
                    </text>
                  </motion.g>
                );
              })}

              {/* Compass rose */}
              <g transform="translate(840, 60)">
                <circle cx="0" cy="0" r="20" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <text x="0" y="-8" textAnchor="middle" fill="rgba(255,255,255,0.4)" style={{ fontSize: 8, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>N</text>
                <text x="0" y="14" textAnchor="middle" fill="rgba(255,255,255,0.2)" style={{ fontSize: 7, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>S</text>
                <text x="12" y="3" textAnchor="middle" fill="rgba(255,255,255,0.2)" style={{ fontSize: 7, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>E</text>
                <text x="-12" y="3" textAnchor="middle" fill="rgba(255,255,255,0.2)" style={{ fontSize: 7, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>W</text>
              </g>
            </svg>
          </div>

          {/* Side panel */}
          <div className="shrink-0 w-full lg:w-[240px]">
            <AnimatePresence mode="wait">
              {hovered ? (
                <motion.div
                  key={hovered}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl p-5"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${regionMap[hovered].color}40`,
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {(() => {
                    const region = regionMap[hovered];
                    return (
                      <>
                        <div className="text-2xl mb-3">{TERRAIN_ICONS[region.terrain]}</div>
                        <div style={{ fontSize: "9px", letterSpacing: "0.25em", color: region.color, textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 4 }}>
                          {region.terrain} Region
                        </div>
                        <div style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "16px", fontWeight: 700, color: "#ffffff", marginBottom: 10, lineHeight: 1.2 }}>
                          {region.name}
                        </div>
                        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, fontFamily: "'Inter', system-ui, sans-serif", marginBottom: 12 }}>
                          {region.description}
                        </p>
                        <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: 6 }}>
                          Associated Quest
                        </div>
                        <div style={{ fontSize: "11px", color: "#00D4FF", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 12 }}>
                          {region.quest}
                        </div>
                        <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: 6 }}>
                          Technologies
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {region.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded"
                              style={{
                                background: `${region.color}18`,
                                border: `1px solid ${region.color}35`,
                                fontSize: "10px",
                                color: region.color,
                                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl p-5 text-center"
                  style={{
                    background: "rgba(255,255,255,0.01)",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  <div style={{ fontSize: "32px", marginBottom: 12, opacity: 0.3 }}>🗺</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", fontFamily: "'Space Grotesk', system-ui, sans-serif", lineHeight: 1.6 }}>
                    Hover over a region to explore project territories
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Legend */}
            <div className="mt-4 space-y-2">
              {REGIONS.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-all"
                  style={{
                    background: hovered === r.id ? `${r.color}10` : "transparent",
                    border: hovered === r.id ? `1px solid ${r.color}30` : "1px solid transparent",
                  }}
                  onMouseEnter={() => setHovered(r.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.color, boxShadow: `0 0 6px ${r.glow}`, flexShrink: 0 }} />
                  <span style={{ fontSize: "11px", color: hovered === r.id ? r.color : "rgba(255,255,255,0.45)", fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: hovered === r.id ? 600 : 400 }}>
                    {r.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
