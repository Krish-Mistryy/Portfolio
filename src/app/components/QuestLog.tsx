import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, ChevronRight, Star } from "lucide-react";

interface Quest {
  id: string;
  title: string;
  difficulty: number;
  reward: string;
  status: "Completed" | "Active";
  description: string;
  technologies: string[];
  type: string;
}

const QUESTS: Quest[] = [
  {
    id: "trackly",
    title: "Trackly",
    difficulty: 4,
    reward: "Analytics Platform",
    status: "Completed",
    type: "Main Quest",
    description: "A full-stack analytics and tracking platform with real-time dashboards, user behavior insights, and comprehensive reporting tools.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express"],
  },
  {
    id: "vanguard",
    title: "Vanguard Protocol",
    difficulty: 5,
    reward: "Graphics Programming",
    status: "Completed",
    type: "Legendary Quest",
    description: "A 3D graphics engine and renderer built with OpenGL, featuring lighting systems, shader programming, and real-time 3D scene management.",
    technologies: ["C++", "OpenGL", "GLSL", "Python"],
  },
  {
    id: "stego",
    title: "Secure Image Steganography Tool",
    difficulty: 4,
    reward: "Cybersecurity",
    status: "Completed",
    type: "Side Quest",
    description: "A cryptography application that hides encrypted data within image files using advanced steganographic algorithms and AES encryption.",
    technologies: ["Python", "Cryptography", "PIL", "NumPy"],
  },
  {
    id: "expense",
    title: "Expense Tracker",
    difficulty: 3,
    reward: "Java Development",
    status: "Completed",
    type: "Side Quest",
    description: "A cross-platform expense management application with data visualization, budget planning, and financial analytics built in Java.",
    technologies: ["Java", "JavaFX", "MySQL", "JDBC"],
  },
  {
    id: "portfolio",
    title: "Interactive Portfolio",
    difficulty: 3,
    reward: "React UI",
    status: "Completed",
    type: "Main Quest",
    description: "A cinematic AAA game-inspired developer portfolio featuring advanced animations, interactive elements, and immersive UI design.",
    technologies: ["React.js", "TypeScript", "Tailwind", "Motion"],
  },
];

function DifficultyStars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={10}
          fill={i < count ? "#00D4FF" : "transparent"}
          color={i < count ? "#00D4FF" : "rgba(255,255,255,0.2)"}
        />
      ))}
    </div>
  );
}

const TYPE_COLORS: Record<string, string> = {
  "Legendary Quest": "#F59E0B",
  "Main Quest": "#00D4FF",
  "Side Quest": "#8B5CF6",
};

export function QuestLog() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ background: "linear-gradient(135deg, #050505 0%, #050a08 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 py-8 md:py-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div style={{ fontSize: "10px", letterSpacing: "0.4em", color: "#00D4FF", textTransform: "uppercase", fontFamily: "'Space Grotesk', system-ui, sans-serif", marginBottom: 6 }}>
            // QUEST LOG
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "28px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", lineHeight: 1 }}>
            Completed Missions
          </h2>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: 6 }}>
            {QUESTS.filter((q) => q.status === "Completed").length} quests completed · All objectives achieved
          </p>
        </motion.div>

        <div className="space-y-4">
          {QUESTS.map((quest, idx) => {
            const isOpen = selected === quest.id;
            const typeColor = TYPE_COLORS[quest.type] ?? "#8B5CF6";

            return (
              <motion.div
                key={quest.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
              >
                <div
                  className="rounded-2xl overflow-hidden cursor-pointer transition-all"
                  style={{
                    background: isOpen
                      ? "rgba(0,212,255,0.04)"
                      : "rgba(255,255,255,0.02)",
                    border: isOpen
                      ? "1px solid rgba(0,212,255,0.2)"
                      : "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(16px)",
                  }}
                  onClick={() => setSelected(isOpen ? null : quest.id)}
                >
                  {/* Quest header row */}
                  <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5">
                    {/* Status icon */}
                    <div
                      className="shrink-0 flex items-center justify-center rounded-xl"
                      style={{
                        width: 44,
                        height: 44,
                        background: "rgba(0,212,255,0.1)",
                        border: "1px solid rgba(0,212,255,0.2)",
                      }}
                    >
                      <CheckCircle size={18} color="#00D4FF" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span
                          style={{
                            fontSize: "10px",
                            color: typeColor,
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            fontFamily: "'Space Grotesk', system-ui, sans-serif",
                          }}
                        >
                          {quest.type}
                        </span>
                        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "10px" }}>·</span>
                        <span style={{ fontSize: "10px", color: "#00D4FF", letterSpacing: "0.1em", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                          {quest.status}
                        </span>
                      </div>
                      <div style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontSize: "16px", fontWeight: 600, color: "#ffffff", letterSpacing: "0.01em" }}>
                        {quest.title}
                      </div>
                    </div>

                    {/* Right side info */}
                    <div className="hidden sm:block shrink-0 text-right">
                      <DifficultyStars count={quest.difficulty} />
                      <div
                        className="mt-1"
                        style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em" }}
                      >
                        Reward: <span style={{ color: "rgba(255,255,255,0.6)" }}>{quest.reward}</span>
                      </div>
                    </div>

                    {/* Chevron */}
                    <motion.div
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      <ChevronRight size={16} />
                    </motion.div>
                  </div>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          className="px-5 pb-5"
                          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                        >
                          <div className="pt-4">
                            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, fontFamily: "'Inter', system-ui, sans-serif", marginBottom: 16 }}>
                              {quest.description}
                            </p>

                            {/* Tech tags */}
                            <div className="flex flex-wrap gap-2">
                              {quest.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-3 py-1 rounded-lg"
                                  style={{
                                    background: "rgba(139,92,246,0.1)",
                                    border: "1px solid rgba(139,92,246,0.25)",
                                    fontSize: "10px",
                                    color: "#A78BFA",
                                    letterSpacing: "0.05em",
                                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                  }}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
