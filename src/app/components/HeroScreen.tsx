import { motion } from "motion/react";
import { ChevronRight, User, Download } from "lucide-react";
import { Section } from "./Navigation";

interface HeroScreenProps {
  onNavigate: (section: Section) => void;
}

export function HeroScreen({ onNavigate }: HeroScreenProps) {
  const stats = [
    { label: "Level", value: "20" },
    { label: "Class", value: "Full Stack" },
    { label: "Guild", value: "KES' Shroff" },
    { label: "Quests", value: "5 Done" },
  ];

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center"
      style={{ background: "#241F21" }}
    >
      {/* Hero illustration — full bleed, studio desk on the right, flat #241F21 on the left */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero.png"
          alt="Midnight Studio"
          className="w-full h-full"
          style={{ objectFit: "cover", objectPosition: "right center" }}
        />
        {/* Soft feather on the left so headline is always crisp */}
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: "52%",
            background:
              "linear-gradient(to right, #241F21 0%, rgba(36,31,33,0.85) 65%, transparent 100%)",
          }}
        />
      </div>

      {/* Subtle warm vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, transparent 45%, rgba(36,31,33,0.45) 100%)",
        }}
      />

      {/* Content panel — left-aligned over the flat charcoal side */}
      <div className="relative z-10 w-full max-w-xl mr-auto px-8 md:px-14 pt-8 md:pt-0">
        {/* Badges row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.35 }}
          className="flex items-center gap-2 mb-6 flex-wrap"
        >
          <div
            className="px-3 py-1 rounded"
            style={{
              background: "rgba(229,154,60,0.1)",
              border: "1px solid rgba(229,154,60,0.3)",
              fontSize: "10px",
              letterSpacing: "0.25em",
              color: "#E59A3C",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Full Stack Developer
          </div>
          <div
            className="px-3 py-1 rounded"
            style={{
              background: "rgba(234,229,220,0.06)",
              border: "1px solid rgba(234,229,220,0.15)",
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "rgba(234,229,220,0.6)",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Level 20
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "clamp(48px, 7vw, 88px)",
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            marginBottom: 8,
          }}
        >
          KRISH
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "clamp(48px, 7vw, 88px)",
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            color: "#E59A3C",
            marginBottom: 24,
          }}
        >
          MISTRY
        </motion.h1>

        {/* Objective */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.35 }}
          className="mb-8"
        >
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.25em",
              color: "rgba(234,229,220,0.3)",
              textTransform: "uppercase",
              marginBottom: 6,
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
            }}
          >
            Current Objective
          </div>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(234,229,220,0.7)",
              lineHeight: 1.5,
              fontFamily: "'Inter', system-ui, sans-serif",
              maxWidth: 420,
            }}
          >
            Building modern software experiences. Mumbai, India.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.35 }}
          className="flex flex-wrap gap-4 md:gap-6 mb-10"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: "rgba(234,229,220,0.3)",
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "#E59A3C",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  fontWeight: 600,
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.35 }}
          className="flex flex-wrap gap-3"
        >
          <button
            onClick={() => onNavigate("quests")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all"
            style={{
              background: "#E59A3C",
              color: "#241F21",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
            }}
          >
            <ChevronRight size={16} />
            Start Adventure
          </button>

          <button
            onClick={() => onNavigate("character")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all"
            style={{
              background: "rgba(234,229,220,0.06)",
              border: "1px solid rgba(229,154,60,0.25)",
              color: "rgba(234,229,220,0.85)",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
            }}
          >
            <User size={16} />
            View Character
          </button>

          <a
            href="/Krish Mistry Resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all"
            style={{
              background: "rgba(234,229,220,0.06)",
              border: "1px solid rgba(229,154,60,0.2)",
              color: "rgba(234,229,220,0.7)",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            <Download size={16} />
            Resume
          </a>
        </motion.div>
      </div>
    </div>
  );
}
