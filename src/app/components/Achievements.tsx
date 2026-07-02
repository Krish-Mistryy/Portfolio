import { motion } from "motion/react";

type Rarity = "Bronze" | "Silver" | "Gold" | "Legendary";

interface Achievement {
  id: string;
  title: string;
  description: string;
  rarity: Rarity;
  icon: string;
  unlocked: boolean;
  date?: string;
}

const RARITY_STYLES: Record<Rarity, { color: string; bg: string; border: string; glow: string }> = {
  Bronze: { color: "#CD7F32", bg: "rgba(205,127,50,0.08)", border: "rgba(205,127,50,0.35)", glow: "rgba(205,127,50,0.3)" },
  Silver: { color: "#C0C0C0", bg: "rgba(192,192,192,0.06)", border: "rgba(192,192,192,0.3)", glow: "rgba(192,192,192,0.25)" },
  Gold: { color: "#FFD700", bg: "rgba(255,215,0,0.06)", border: "rgba(255,215,0,0.35)", glow: "rgba(255,215,0,0.3)" },
  Legendary: { color: "#00D4FF", bg: "rgba(0,212,255,0.06)", border: "rgba(0,212,255,0.4)", glow: "rgba(0,212,255,0.35)" },
};

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "trackly-dev",
    title: "Platform Architect",
    description: "Developed Trackly — a full analytics platform from conception to deployment",
    rarity: "Gold",
    icon: "📊",
    unlocked: true,
    date: "2024",
  },
  {
    id: "graphics-engine",
    title: "Graphics Virtuoso",
    description: "Built a 3D Graphics Engine from scratch using OpenGL and C++",
    rarity: "Legendary",
    icon: "🖥",
    unlocked: true,
    date: "2024",
  },
  {
    id: "steganography",
    title: "Cipher Master",
    description: "Created a Secure Image Steganography Tool with AES encryption",
    rarity: "Gold",
    icon: "🔐",
    unlocked: true,
    date: "2024",
  },
  {
    id: "aayra-live",
    title: "Web Apprentice",
    description: "Professional Experience as Trainee Web Developer at Aayra Live",
    rarity: "Silver",
    icon: "💼",
    unlocked: true,
    date: "2023",
  },
  {
    id: "video-editor",
    title: "Visual Storyteller",
    description: "Video Editor at Mistry Design Studio — mastering post-production craft",
    rarity: "Silver",
    icon: "🎬",
    unlocked: true,
    date: "2023",
  },
  {
    id: "event-coord",
    title: "Commander of Chaos",
    description: "Freelance Event Operations Coordinator — managed large-scale productions",
    rarity: "Bronze",
    icon: "🎯",
    unlocked: true,
    date: "2023",
  },
  {
    id: "expense-tracker",
    title: "Java Journeyman",
    description: "Built an Expense Tracker application in Java with data visualization",
    rarity: "Bronze",
    icon: "📱",
    unlocked: true,
    date: "2023",
  },
  {
    id: "portfolio",
    title: "World Builder",
    description: "Created an Awwwards-quality interactive developer portfolio",
    rarity: "Legendary",
    icon: "🌐",
    unlocked: true,
    date: "2025",
  },
];

function AchievementBadge({ ach, delay }: { ach: Achievement; delay: number }) {
  const style = RARITY_STYLES[ach.rarity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 180 }}
      className="relative rounded-2xl p-5 flex gap-4 items-start"
      style={{
        background: style.bg,
        border: `1px solid ${style.border}`,
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Rarity indicator top line */}
      <div
        className="absolute top-0 left-5 right-5 rounded-b-full"
        style={{ height: 2, background: `linear-gradient(90deg, transparent, ${style.color}, transparent)`, opacity: 0.6 }}
      />

      {/* Badge icon */}
      <div
        className="shrink-0 flex items-center justify-center rounded-xl relative"
        style={{
          width: 52,
          height: 52,
          background: `${style.color}14`,
          border: `1px solid ${style.border}`,
          fontSize: 24,
          boxShadow: `0 0 16px ${style.glow}`,
        }}
      >
        {ach.icon}

        {/* Glow pulse */}
        <motion.div
          className="absolute inset-0 rounded-xl"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }}
          style={{ background: `radial-gradient(circle, ${style.color}30, transparent 70%)` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div
            style={{
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "0.01em",
              lineHeight: 1.3,
            }}
          >
            {ach.title}
          </div>
          {ach.date && (
            <span
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.25)",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                whiteSpace: "nowrap",
                paddingTop: 2,
              }}
            >
              {ach.date}
            </span>
          )}
        </div>

        <p
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.6,
            fontFamily: "'Inter', system-ui, sans-serif",
            marginBottom: 8,
          }}
        >
          {ach.description}
        </p>

        {/* Rarity badge */}
        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full"
          style={{
            background: `${style.color}14`,
            border: `1px solid ${style.color}35`,
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: style.color,
            textTransform: "uppercase",
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
          }}
        >
          <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: style.color, boxShadow: `0 0 4px ${style.color}` }} />
          {ach.rarity}
        </div>
      </div>
    </motion.div>
  );
}

export function Achievements() {
  const counts: Record<Rarity, number> = { Legendary: 0, Gold: 0, Silver: 0, Bronze: 0 };
  ACHIEVEMENTS.forEach((a) => counts[a.rarity]++);

  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ background: "linear-gradient(135deg, #050505 0%, #0a0800 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(255,215,0,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 py-8 md:py-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div style={{ fontSize: "10px", letterSpacing: "0.4em", color: "#FFD700", textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 6 }}>
            // ACHIEVEMENTS
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "28px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", lineHeight: 1 }}>
            Unlocked Milestones
          </h2>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex gap-4 mb-8"
        >
          {(["Legendary", "Gold", "Silver", "Bronze"] as Rarity[]).map((rarity) => {
            const style = RARITY_STYLES[rarity];
            return (
              <div
                key={rarity}
                className="flex items-center gap-2 px-4 py-2 rounded-xl"
                style={{ background: style.bg, border: `1px solid ${style.border}` }}
              >
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: style.color, boxShadow: `0 0 6px ${style.glow}` }} />
                <span style={{ fontSize: "12px", color: style.color, fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600 }}>
                  {counts[rarity]}
                </span>
                <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {rarity}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Achievement grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((ach, idx) => (
            <AchievementBadge key={ach.id} ach={ach} delay={idx * 0.07} />
          ))}
        </div>
      </div>
    </div>
  );
}
