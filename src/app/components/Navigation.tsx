import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { setMuted, getMuted, playHoverSound, playClickSound } from "../../utils/audio";
import {
  Play, User, ScrollText, GitBranch, Package, Trophy, Building2, Map, FileDown, Mail,
  Volume2, VolumeX, Briefcase, Github, Linkedin
} from "lucide-react";

export type Section = "hero" | "character" | "quests" | "arsenal" | "services" | "guild" | "contact";

interface NavItem {
  id: Section | "resume";
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Continue Journey", sublabel: "Hero Overview", icon: <Play size={14} /> },
  { id: "character", label: "Character", sublabel: "Profile & Stats", icon: <User size={14} /> },
  { id: "quests", label: "Quest Log", sublabel: "Projects", icon: <ScrollText size={14} /> },
  { id: "arsenal", label: "Arsenal", sublabel: "Tech & Skills", icon: <Package size={14} /> },
  { id: "services", label: "Services", sublabel: "What I Do", icon: <Briefcase size={14} /> },

  { id: "guild", label: "Guild History", sublabel: "Experience", icon: <Building2 size={14} /> },

  { id: "resume", label: "Resume", sublabel: "Download", icon: <FileDown size={14} /> },
  { id: "contact", label: "Contact", sublabel: "Final Quest", icon: <Mail size={14} /> },
];

interface NavigationProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Navigation({ activeSection, onNavigate, isOpen, onClose }: NavigationProps) {
  const [muted, setMutedState] = useState(true);

  useEffect(() => {
    setMutedState(getMuted());
  }, []);

  const handleToggleMute = () => {
    const newState = !muted;
    setMutedState(newState);
    setMuted(newState);
    if (!newState) playClickSound();
  };

  const handleClick = (id: Section | "resume") => {
    playClickSound();
    if (id === "resume") {
      // Trigger resume download
      const link = document.createElement("a");
      link.href = "/Krish Mistry Resume.pdf";
      link.download = "Krish Mistry Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    onNavigate(id as Section);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <nav
        className={`fixed md:relative inset-y-0 left-0 z-50 flex flex-col shrink-0 h-full transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        style={{
          width: 260,
          background: "rgba(8,8,12,0.95)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
        }}
      >
      {/* Ambient glow top */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: 200,
          background: "radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Logo / Title */}
      <div className="px-6 pt-8 pb-6">
        <div
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "10px",
            letterSpacing: "0.35em",
            color: "#00D4FF",
            fontWeight: 600,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          KRISH MISTRY
        </div>
        <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Developer Portfolio
        </div>
        {/* Thin divider */}
        <div className="mt-4" style={{ height: "1px", background: "linear-gradient(90deg, #00D4FF33, transparent)" }} />
      </div>

      {/* Menu label */}
      <div
        className="px-6 pb-3"
        style={{ fontSize: "9px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}
      >
        Main Menu
      </div>

      {/* Nav items */}
      <div className="flex-1 px-3 space-y-0.5 overflow-y-auto custom-scrollbar">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleClick(item.id)}
              className="relative w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all group"
              style={{
                background: isActive
                  ? "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(139,92,246,0.08))"
                  : "transparent",
                border: isActive ? "1px solid rgba(0,212,255,0.2)" : "1px solid transparent",
              }}
              whileHover={{ x: 2 }}
              onMouseEnter={() => !isActive && playHoverSound()}
            >
              {/* Active glow bar */}
              {isActive && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute left-0 inset-y-0 rounded-l-lg"
                  style={{
                    width: 2,
                    background: "linear-gradient(180deg, #00D4FF, #8B5CF6)",
                    boxShadow: "0 0 8px rgba(0,212,255,0.8)",
                  }}
                />
              )}

              {/* Icon */}
              <div
                className="flex items-center justify-center rounded shrink-0"
                style={{
                  width: 28,
                  height: 28,
                  background: isActive
                    ? "rgba(0,212,255,0.15)"
                    : "rgba(255,255,255,0.05)",
                  color: isActive ? "#00D4FF" : "rgba(255,255,255,0.4)",
                  transition: "all 0.2s",
                }}
              >
                {item.icon}
              </div>

              {/* Text */}
              <div className="min-w-0 flex-1">
                <div
                  style={{
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    fontSize: "12px",
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? "#ffffff" : "rgba(255,255,255,0.55)",
                    letterSpacing: "0.02em",
                    lineHeight: 1.2,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: "9px",
                    color: isActive ? "rgba(0,212,255,0.7)" : "rgba(255,255,255,0.2)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginTop: 1,
                  }}
                >
                  {item.sublabel}
                </div>
              </div>

              {/* Hover glow effect */}
              {!isActive && (
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Social Links */}
      <div className="px-6 pb-2">
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Krish-Mistryy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-lg transition-colors hover:bg-white/5 text-white/40 hover:text-white"
            style={{ width: 32, height: 32 }}
            onMouseEnter={playHoverSound}
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/krish-mistryy/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-lg transition-colors hover:bg-white/5 text-white/40 hover:text-white"
            style={{ width: 32, height: 32 }}
            onMouseEnter={playHoverSound}
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>

      {/* Bottom status */}
      <div className="px-6 py-5">
        <div className="mt-4" style={{ height: "1px", background: "rgba(255,255,255,0.05)", marginBottom: 16 }} />
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#10B981", boxShadow: "0 0 6px rgba(16,185,129,0.8)" }}
              />
              <span style={{ fontSize: "10px", color: "#10B981", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Status: Open for co-op
              </span>
            </div>
            <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>
              Mumbai, India
            </div>
          </div>
          
          {/* Sound Toggle */}
          <button
            onClick={handleToggleMute}
            onMouseEnter={playHoverSound}
            className="p-2 rounded-lg transition-colors hover:bg-white/5 text-white/40 hover:text-white"
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>
    </nav>
    </>
  );
}
