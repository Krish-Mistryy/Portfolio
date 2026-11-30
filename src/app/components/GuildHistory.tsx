import { motion } from "motion/react";

interface Guild {
  id: string;
  name: string;
  role: string;
  period: string;
  type: string;
  iconSrc: string;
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
    iconSrc: "/images/icons/keyboard.png",
    color: "#E59A3C",
    description:
      "Joined the Aayra Live Technology Guild as a Trainee Web Developer. Gained hands-on experience building and maintaining web applications, collaborating with senior developers on production-grade projects.",
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js"],
    rank: "Apprentice Developer",
  },
  {
    id: "mistry-design",
    name: "Mistry Design Studio",
    role: "Video Editor",
    period: "2022–2023",
    type: "Creative Guild",
    iconSrc: "/images/icons/clapperboard.png",
    color: "#D4B483",
    description:
      "Served as Video Editor at Mistry Design Studio — a creative production guild. Crafted engaging video content, mastered post-production workflows, and developed a keen eye for visual storytelling.",
    skills: ["Video Editing", "Color Grading", "Motion Graphics", "Adobe Suite"],
    rank: "Creative Master",
  },
  {
    id: "freelance",
    name: "Freelance Guild",
    role: "Event Operations Coordinator",
    period: "2022–Present",
    type: "Independent Mercenary",
    iconSrc: "/images/icons/badge.png",
    color: "#E59A3C",
    description:
      "Operating as an independent mercenary in the Freelance Guild. Coordinated large-scale events, managed multi-team operations, and delivered seamless experiences for diverse clientele.",
    skills: [
      "Project Management",
      "Team Coordination",
      "Logistics",
      "Client Relations",
    ],
    rank: "Solo Contractor",
  },
];

export function GuildHistory() {
  return (
    <div
      className="w-full h-full overflow-y-auto custom-scrollbar"
      style={{ background: "#241F21" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(229,154,60,0.04) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(234,229,220,0.02) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 py-8 md:py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.4em",
              color: "#E59A3C",
              textTransform: "uppercase",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              marginBottom: 6,
            }}
          >
            // GUILD HISTORY
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#EAE5DC",
              letterSpacing: "-0.01em",
              lineHeight: 1,
            }}
          >
            Experience Timeline
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "rgba(234,229,220,0.45)",
              marginTop: 6,
            }}
          >
            Guild memberships and professional quests
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0"
            style={{
              width: 1,
              background:
                "linear-gradient(180deg, rgba(229,154,60,0.35), rgba(212,180,131,0.2), transparent)",
            }}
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
                    background: "#1A1618",
                    border: `1px solid ${guild.color}55`,
                  }}
                >
                  <img
                    src={guild.iconSrc}
                    alt=""
                    style={{ width: 22, height: 22, objectFit: "contain" }}
                  />
                </div>

                {/* Guild card */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: "rgba(234,229,220,0.03)",
                    border: "1px solid rgba(234,229,220,0.07)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {/* Top accent bar */}
                  <div
                    style={{
                      height: 2,
                      background: `linear-gradient(90deg, ${guild.color}70, transparent)`,
                    }}
                  />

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
                              fontFamily:
                                "'Space Grotesk', system-ui, sans-serif",
                            }}
                          >
                            {guild.type}
                          </span>
                        </div>
                        <h3
                          style={{
                            fontFamily:
                              "'Space Grotesk', system-ui, sans-serif",
                            fontSize: "20px",
                            fontWeight: 700,
                            color: "#EAE5DC",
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
                          background: "rgba(234,229,220,0.04)",
                          border: "1px solid rgba(234,229,220,0.08)",
                          fontSize: "11px",
                          color: "rgba(234,229,220,0.55)",
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {guild.period}
                      </div>
                    </div>

                    {/* Role + rank */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      <div
                        className="px-3 py-1 rounded-lg"
                        style={{
                          background: `${guild.color}16`,
                          border: `1px solid ${guild.color}35`,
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
                          background: "rgba(234,229,220,0.04)",
                          border: "1px solid rgba(234,229,220,0.08)",
                          fontSize: "12px",
                          color: "rgba(234,229,220,0.5)",
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        }}
                      >
                        {guild.rank}
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: "13px",
                        color: "rgba(234,229,220,0.6)",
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
                          color: "rgba(234,229,220,0.3)",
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
                              background: "rgba(229,154,60,0.07)",
                              border: "1px solid rgba(229,154,60,0.18)",
                              fontSize: "10px",
                              color: "rgba(234,229,220,0.75)",
                              fontFamily:
                                "'Space Grotesk', system-ui, sans-serif",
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
                  background: "rgba(229,154,60,0.15)",
                  border: "1px solid rgba(229,154,60,0.45)",
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#E59A3C",
                  }}
                />
              </div>

              <div
                className="px-5 py-4 rounded-2xl flex items-center gap-4"
                style={{
                  background: "rgba(229,154,60,0.06)",
                  border: "1px solid rgba(229,154,60,0.22)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.2em",
                      color: "#E59A3C",
                      textTransform: "uppercase",
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    }}
                  >
                    Current Status
                  </div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#EAE5DC",
                      marginTop: 2,
                    }}
                  >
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
