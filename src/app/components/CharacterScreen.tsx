import { motion } from "motion/react";
import { Shield, MapPin, GraduationCap, Crosshair, Download } from "lucide-react";

interface Stat {
  label: string;
  value: number;
  displayValue?: string;
  color: string;
}

const STATS: Stat[] = [
  { label: "Lines of Code", value: 95, displayValue: "500k+", color: "#00D4FF" },
  { label: "Coffees Consumed", value: 85, displayValue: "1,024", color: "#8B5CF6" },
  { label: "Bugs Squashed", value: 92, displayValue: "404", color: "#00D4FF" },
  { label: "Late Night Coding", value: 88, displayValue: "Max Level", color: "#8B5CF6" },
  { label: "Stack Overflow Visits", value: 80, displayValue: "Too Many", color: "#00D4FF" },
  { label: "Pixel Perfect Obsession", value: 98, displayValue: "Extreme", color: "#8B5CF6" },
];

function StatBar({ stat, delay }: { stat: Stat; delay: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.6)", letterSpacing: "0.05em", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
          {stat.label}
        </span>
        <span style={{ fontSize: "11px", color: stat.color, fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600 }}>
          {stat.displayValue ?? stat.value}
        </span>
      </div>
      <div
        className="relative overflow-hidden"
        style={{ height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: 2 }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${stat.value}%` }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
          className="absolute inset-y-0 left-0"
          style={{
            borderRadius: 2,
            background: `linear-gradient(90deg, ${stat.color}66, ${stat.color})`,
            boxShadow: `0 0 8px ${stat.color}88`,
          }}
        />
      </div>
    </div>
  );
}

function CharacterSilhouette() {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: "100%", height: 280 }}
    >
      {/* Outer glow ring */}
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute rounded-full"
        style={{
          width: 200,
          height: 200,
          background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
          boxShadow: "0 0 60px rgba(139,92,246,0.3)",
        }}
      />

      {/* SVG silhouette */}
      <svg width="130" height="220" viewBox="0 0 130 220" fill="none">
        <defs>
          <radialGradient id="bodyGrad" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.4" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Head */}
        <ellipse cx="65" cy="38" rx="22" ry="25" fill="url(#bodyGrad)" filter="url(#glow)" opacity="0.85" />

        {/* Neck */}
        <rect x="58" y="60" width="14" height="12" fill="url(#bodyGrad)" opacity="0.7" />

        {/* Body/Torso */}
        <path
          d="M30 75 C30 72 45 68 65 68 C85 68 100 72 100 75 L105 140 C105 143 88 148 65 148 C42 148 25 143 25 140 Z"
          fill="url(#bodyGrad)"
          opacity="0.75"
          filter="url(#glow)"
        />

        {/* Left arm */}
        <path
          d="M32 80 C25 82 18 100 15 125 L22 127 C25 104 30 88 35 85 Z"
          fill="url(#bodyGrad)"
          opacity="0.65"
        />

        {/* Right arm */}
        <path
          d="M98 80 C105 82 112 100 115 125 L108 127 C105 104 100 88 95 85 Z"
          fill="url(#bodyGrad)"
          opacity="0.65"
        />

        {/* Left leg */}
        <path
          d="M40 145 C37 160 33 185 32 210 L50 210 C51 185 54 162 55 148 Z"
          fill="url(#bodyGrad)"
          opacity="0.6"
        />

        {/* Right leg */}
        <path
          d="M90 145 C93 160 97 185 98 210 L80 210 C79 185 76 162 75 148 Z"
          fill="url(#bodyGrad)"
          opacity="0.6"
        />

        {/* Eye glows */}
        <circle cx="57" cy="36" r="3" fill="#00D4FF" opacity="0.9" filter="url(#glow)" />
        <circle cx="73" cy="36" r="3" fill="#00D4FF" opacity="0.9" filter="url(#glow)" />

        {/* Chest rune */}
        <path
          d="M58 95 L65 85 L72 95 L68 110 L65 115 L62 110 Z"
          fill="none"
          stroke="#00D4FF"
          strokeWidth="1.5"
          opacity="0.7"
          filter="url(#glow)"
        />

        {/* Animated energy lines */}
        <motion.line
          x1="65" y1="0" x2="65" y2="20"
          stroke="#00D4FF"
          strokeWidth="1"
          strokeDasharray="3 3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          opacity={0.4}
        />
        <motion.line
          x1="65" y1="215" x2="65" y2="230"
          stroke="#8B5CF6"
          strokeWidth="1"
          strokeDasharray="3 3"
          animate={{ strokeDashoffset: [0, 20] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          opacity={0.4}
        />
      </svg>

      {/* Ground glow */}
      <div
        className="absolute bottom-0"
        style={{
          width: 100,
          height: 20,
          background: "radial-gradient(ellipse, rgba(0,212,255,0.25) 0%, transparent 70%)",
          filter: "blur(4px)",
        }}
      />
    </div>
  );
}

export function CharacterScreen() {
  const profileInfo = [
    { icon: <Shield size={12} />, label: "Class", value: "Full Stack Developer" },
    { icon: <GraduationCap size={12} />, label: "Guild", value: "KES' Shroff College" },
    { icon: <Crosshair size={12} />, label: "Rank", value: "BSc IT Student" },
    { icon: <MapPin size={12} />, label: "Location", value: "Mumbai, India" },
  ];

  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ background: "linear-gradient(135deg, #050505 0%, #0a050f 100%)" }}
    >
      {/* Bg texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 70% 30%, rgba(139,92,246,0.06) 0%, transparent 60%), radial-gradient(circle at 30% 70%, rgba(0,212,255,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-8 py-10">
        {/* Section header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div style={{ fontSize: "10px", letterSpacing: "0.4em", color: "#00D4FF", textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 6 }}>
            // CHARACTER PROFILE
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "28px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", lineHeight: 1.2 }}>
            Developer Stats
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Character portrait + profile info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            {/* Portrait panel */}
            <div
              className="mb-4 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                backdropFilter: "blur(16px)",
                padding: "24px 16px 16px",
              }}
            >
              <CharacterSilhouette />

              {/* Name badge */}
              <div className="text-center mt-2">
                <div
                  style={{
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                  }}
                >
                  Krish Mistry
                </div>
                <div
                  className="flex items-center justify-center gap-2 mt-1"
                  style={{ fontSize: "11px", color: "#00D4FF", letterSpacing: "0.1em" }}
                >
                  <motion.span
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#00D4FF", boxShadow: "0 0 6px #00D4FF" }}
                  />
                  LEVEL 20 · BSc IT STUDENT
                </div>
              </div>
            </div>

            {/* Profile info cards */}
            <div className="space-y-2">
              {profileInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div style={{ color: "#8B5CF6" }}>{info.icon}</div>
                  <div>
                    <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", lineHeight: 1 }}>
                      {info.label}
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginTop: 2 }}>
                      {info.value}
                    </div>
                  </div>
                </div>
              ))}

              {/* Alignment badge */}
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, rgba(0,212,255,0.06), rgba(139,92,246,0.06))",
                  border: "1px solid rgba(0,212,255,0.15)",
                }}
              >
                <div style={{ color: "#00D4FF" }}>⚡</div>
                <div>
                  <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", lineHeight: 1 }}>
                    Alignment
                  </div>
                  <div style={{ fontSize: "12px", color: "#00D4FF", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginTop: 2, fontWeight: 600 }}>
                    Problem Solver
                  </div>
                </div>
              </div>
              </div>

              {/* Download Resume */}
              <a
                href="/Krish Mistry Resume.pdf"
                download
                className="flex items-center justify-center gap-2 px-4 py-3 mt-4 rounded-xl transition-all"
                style={{
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00D4FF",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                <Download size={14} />
                Export Character Sheet
              </a>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl h-full"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                backdropFilter: "blur(16px)",
                padding: "28px",
              }}
            >
              <div
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  color: "rgba(255,255,255,0.3)",
                  textTransform: "uppercase",
                  marginBottom: 24,
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                }}
              >
                Character Statistics
              </div>

              <div className="space-y-5">
                {STATS.map((stat, idx) => (
                  <StatBar key={stat.label} stat={stat} delay={0.3 + idx * 0.08} />
                ))}
              </div>

              {/* Divider */}
              <div
                className="my-7"
                style={{ height: "1px", background: "rgba(255,255,255,0.05)" }}
              />

              {/* Overall power level */}
              <div>
                <div
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.3em",
                    color: "rgba(255,255,255,0.3)",
                    textTransform: "uppercase",
                    marginBottom: 12,
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  }}
                >
                  Power Level
                </div>
                <div className="flex items-end gap-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontSize: "56px",
                      fontWeight: 700,
                      lineHeight: 1,
                      background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    88
                  </motion.div>
                  <div style={{ paddingBottom: 6 }}>
                    <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>Overall Rating</div>
                    <div style={{ fontSize: "11px", color: "#8B5CF6" }}>Elite Developer</div>
                  </div>
                </div>

                {/* Power bar */}
                <div
                  className="mt-3 relative overflow-hidden"
                  style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: 2 }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "88%" }}
                    transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }}
                    className="absolute inset-y-0 left-0"
                    style={{
                      borderRadius: 2,
                      background: "linear-gradient(90deg, #00D4FF, #8B5CF6, #00D4FF)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 2s linear infinite",
                      boxShadow: "0 0 12px rgba(0,212,255,0.6)",
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
