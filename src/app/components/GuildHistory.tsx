import { motion } from "motion/react";
import { Building2, Code, Clapperboard, Zap } from "lucide-react";

interface Guild {
  id: string;
  name: string;
  role: string;
  period: string;
  type: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  skills: string[];
  rank: string;
}

const GUILDS: Guild[] = [
  {
    id: "aayra",
    name: "Aayra Live",
    role: "Trainee Web Developer",
    period: "2023",
    type: "Technology Guild",
    icon: <Code size={18} />,
    color: "#00D4FF",
    description: "Joined the Aayra Live Technology Guild as a Trainee Web Developer. Gained hands-on experience building and maintaining web applications, collaborating with senior developers on production-grade projects.",
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js"],
    rank: "Apprentice Developer",
  },
  {
    id: "mistry-design",
    name: "Mistry Design Studio",
    role: "Video Editor",
    period: "2022–2023",
    type: "Creative Guild",
    icon: <Clapperboard size={18} />,
    color: "#8B5CF6",
    description: "Served as Video Editor at Mistry Design Studio — a creative production guild. Crafted engaging video content, mastered post-production workflows, and developed a keen eye for visual storytelling.",
    skills: ["Video Editing", "Color Grading", "Motion Graphics", "Adobe Suite"],
    rank: "Creative Master",
  },
  {
    id: "freelance",
    name: "Freelance Guild",
    role: "Event Operations Coordinator",
    period: "2022–Present",
    type: "Independent Mercenary",
    icon: <Zap size={18} />,
    color: "#F59E0B",
    description: "Operating as an independent mercenary in the Freelance Guild. Coordinated large-scale events, managed multi-team operations, and delivered seamless experiences for diverse clientele.",
    skills: ["Project Management", "Team Coordination", "Logistics", "Client Relations"],
    rank: "Solo Contractor",
  },
];

export function GuildHistory() {
  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ background: "linear-gradient(135deg, #050505 0%, #050810 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(0,212,255,0.04) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(139,92,246,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 py-8 md:py-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div style={{ fontSize: "10px", letterSpacing: "0.4em", color: "#8B5CF6", textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 6 }}>
            // GUILD HISTORY
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "28px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", lineHeight: 1 }}>
            Experience Timeline
          </h2>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: 6 }}>
            Guild memberships and professional quests
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0"
            style={{ width: 1, background: "linear-gradient(180deg, #00D4FF33, #8B5CF633, transparent)" }}
          />

          <div className="space-y-10 pl-16">
            {GUILDS.map((guild, idx) => (
              <motion.div
                key={guild.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.15 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div
                  className="absolute flex items-center justify-center rounded-full"
                  style={{
                    left: -52,
                    top: 20,
                    width: 44,
                    height: 44,
                    background: `${guild.color}18`,
                    border: `1px solid ${guild.color}50`,
                    color: guild.color,
                    boxShadow: `0 0 16px ${guild.color}40`,
                  }}
                >
                  {guild.icon}
                </div>

                {/* Guild card */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {/* Top accent bar */}
                  <div style={{ height: 2, background: `linear-gradient(90deg, ${guild.color}60, transparent)` }} />

                  <div className="p-6">
                    {/* Meta row */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            style={{
                              fontSize: "10px",
                              letterSpacing: "0.2em",
                              color: guild.color,
                              textTransform: "uppercase",
                              fontFamily: "'Space Grotesk', system-ui, sans-serif",
                            }}
                          >
                            {guild.type}
                          </span>
                        </div>
                        <h3
                          style={{
                            fontFamily: "'Space Grotesk', system-ui, sans-serif",
                            fontSize: "20px",
                            fontWeight: 700,
                            color: "#ffffff",
                            letterSpacing: "0.01em",
                            lineHeight: 1.2,
                          }}
                        >
                          {guild.name}
                        </h3>
                      </div>

                      {/* Period badge */}
                      <div
                        className="px-3 py-1.5 rounded-lg shrink-0"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          fontSize: "11px",
                          color: "rgba(255,255,255,0.5)",
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {guild.period}
                      </div>
                    </div>

                    {/* Role + rank */}
                    <div className="flex gap-3 mb-4">
                      <div
                        className="px-3 py-1 rounded-lg"
                        style={{
                          background: `${guild.color}14`,
                          border: `1px solid ${guild.color}30`,
                          fontSize: "12px",
                          color: guild.color,
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                          fontWeight: 600,
                        }}
                      >
                        {guild.role}
                      </div>
                      <div
                        className="px-3 py-1 rounded-lg"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          fontSize: "12px",
                          color: "rgba(255,255,255,0.45)",
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        }}
                      >
                        ⚔ {guild.rank}
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: "13px",
                        color: "rgba(255,255,255,0.55)",
                        lineHeight: 1.7,
                        fontFamily: "'Inter', system-ui, sans-serif",
                        marginBottom: 16,
                      }}
                    >
                      {guild.description}
                    </p>

                    {/* Skills acquired */}
                    <div>
                      <div
                        style={{
                          fontSize: "9px",
                          letterSpacing: "0.25em",
                          color: "rgba(255,255,255,0.25)",
                          textTransform: "uppercase",
                          marginBottom: 8,
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        }}
                      >
                        Skills Acquired
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {guild.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg"
                            style={{
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              fontSize: "10px",
                              color: "rgba(255,255,255,0.5)",
                              fontFamily: "'Space Grotesk', system-ui, sans-serif",
                              letterSpacing: "0.05em",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Current status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="relative"
            >
              <div
                className="absolute flex items-center justify-center rounded-full"
                style={{
                  left: -52,
                  top: 12,
                  width: 44,
                  height: 44,
                  background: "rgba(0,212,255,0.2)",
                  border: "1px solid rgba(0,212,255,0.5)",
                  boxShadow: "0 0 20px rgba(0,212,255,0.4)",
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#00D4FF" }}
                />
              </div>

              <div
                className="px-5 py-4 rounded-2xl flex items-center gap-4"
                style={{
                  background: "rgba(0,212,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.2)",
                }}
              >
                <div>
                  <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#00D4FF", textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                    Current Status
                  </div>
                  <div style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "14px", fontWeight: 600, color: "#ffffff", marginTop: 2 }}>
                    Seeking Next Guild Membership — Open to opportunities
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
