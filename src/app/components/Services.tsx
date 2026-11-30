import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, Code, Wrench, Layers, User, Zap, Server, Video } from "lucide-react";
import { playClickSound, playHoverSound } from "../../utils/audio";

interface ServiceDetails {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconSrc: string;
  color: string;
  offerings: string[];
  tools: { name: string; icon: React.ReactNode }[];
  process: string[];
}

const SERVICES: ServiceDetails[] = [
  {
    id: "frontend",
    title: "Frontend Mastery",
    tagline: "Pixel-perfect interfaces & fluid animations",
    description:
      "I craft immersive, high-performance web applications that captivate users. From structural foundations to complex interactive animations, I ensure the user experience is flawless across all devices.",
    iconSrc: "/images/icons/monitor.png",
    color: "#E59A3C",
    offerings: [
      "Responsive Web Application Design",
      "Interactive Animations (Framer Motion, Canvas)",
      "Performance & SEO Optimization",
      "Custom Design Systems & Component Libraries",
    ],
    tools: [
      { name: "React / Next.js", icon: <Code size={14} /> },
      { name: "TypeScript", icon: <Code size={14} /> },
      { name: "Tailwind CSS", icon: <Layers size={14} /> },
      { name: "Motion", icon: <Zap size={14} /> },
    ],
    process: [
      "Wireframing & UI/UX Design",
      "Component Architecture",
      "Responsive Implementation",
      "Animation & Polish",
    ],
  },
  {
    id: "backend",
    title: "Backend Architecture",
    tagline: "Robust, scalable, and secure server logic",
    description:
      "Building the invisible engine that powers your application. I design scalable database schemas, secure authentication flows, and efficient RESTful APIs to ensure your platform runs smoothly under heavy load.",
    iconSrc: "/images/icons/keyboard.png",
    color: "#D4B483",
    offerings: [
      "RESTful API Design & Development",
      "Database Modeling (SQL & NoSQL)",
      "Authentication & Security implementation",
      "Cloud Deployment & Server Management",
    ],
    tools: [
      { name: "Node.js / Express", icon: <Server size={14} /> },
      { name: "MongoDB / PostgreSQL", icon: <Layers size={14} /> },
      { name: "REST APIs", icon: <Code size={14} /> },
      { name: "Vercel / AWS", icon: <Wrench size={14} /> },
    ],
    process: [
      "System Design & Schema",
      "API Route Implementation",
      "Security Auditing",
      "Deployment & Scaling",
    ],
  },
  {
    id: "video",
    title: "Video Editing",
    tagline: "Cinematic editing & visual storytelling",
    description:
      "Bringing stories to life through the lens. Leveraging my experience at Mistry Design Studio, I provide professional post-production services including dynamic editing, color grading, and motion graphics.",
    iconSrc: "/images/icons/clapperboard.png",
    color: "#E59A3C",
    offerings: [
      "Professional Video Editing",
      "Color Correction & Cinematic Grading",
      "Motion Graphics & Title Sequences",
      "Audio Mixing & Sound Design",
    ],
    tools: [
      { name: "Premiere Pro", icon: <Video size={14} /> },
      { name: "After Effects", icon: <Layers size={14} /> },
      { name: "DaVinci Resolve", icon: <Wrench size={14} /> },
      { name: "Audition", icon: <Zap size={14} /> },
    ],
    process: [
      "Footage Review & Assembly",
      "Rough Cut & Pacing",
      "VFX & Motion Graphics",
      "Color Grading & Audio Mastering",
    ],
  },
  {
    id: "events",
    title: "Event Operations",
    tagline: "Logistics, management & execution",
    description:
      "Orchestrating chaos into seamless experiences. As an independent operations coordinator, I handle logistics, team management, and client relations for large-scale events to ensure everything runs perfectly on the ground.",
    iconSrc: "/images/icons/badge.png",
    color: "#D4B483",
    offerings: [
      "Large-scale Event Logistics",
      "Multi-team Coordination & Leadership",
      "Client Relations & VIP Management",
      "On-site Crisis Resolution",
    ],
    tools: [
      { name: "Project Management", icon: <Wrench size={14} /> },
      { name: "Team Leadership", icon: <User size={14} /> },
      { name: "Scheduling", icon: <Layers size={14} /> },
      { name: "Client Comm.", icon: <Zap size={14} /> },
    ],
    process: [
      "Initial Consultation & Planning",
      "Resource & Team Allocation",
      "On-site Setup & Execution",
      "Post-event Review",
    ],
  },
];

export function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <div
      className="w-full h-full flex flex-col md:flex-row overflow-hidden relative"
      style={{ background: "#241F21" }}
    >
      {/* Subtle warm radial */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-1000"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(229,154,60,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Sidebar List */}
      <div
        className="w-full md:w-80 shrink-0 border-b md:border-b-0 md:border-r z-10 backdrop-blur-xl flex flex-col"
        style={{
          background: "rgba(26,22,24,0.88)",
          borderColor: "rgba(229,154,60,0.08)",
        }}
      >
        <div className="p-4 md:p-8 shrink-0">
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
            // MERCHANT BOARD
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "20px",
              fontWeight: 700,
              color: "#EAE5DC",
              letterSpacing: "-0.01em",
              lineHeight: 1,
            }}
            className="md:text-[24px]"
          >
            Service Loadout
          </h2>
        </div>

        <div
          className="flex-none md:flex-1 overflow-x-auto overflow-y-hidden md:overflow-y-auto px-4 md:px-6 pb-4 md:pb-6 flex flex-row md:flex-col gap-3 md:gap-0 md:space-y-2 custom-scrollbar"
          style={{ scrollbarWidth: "none" }}
        >
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <button
                key={service.id}
                onClick={() => {
                  setActiveId(service.id);
                  playClickSound();
                }}
                onMouseEnter={playHoverSound}
                className="w-[200px] md:w-full shrink-0 flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl text-left transition-all relative overflow-hidden group cursor-pointer"
                style={{
                  background: isActive
                    ? "rgba(229,154,60,0.09)"
                    : "rgba(234,229,220,0.025)",
                  border: `1px solid ${isActive ? "rgba(229,154,60,0.3)" : "rgba(234,229,220,0.06)"}`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    background: isActive
                      ? "rgba(229,154,60,0.18)"
                      : "rgba(234,229,220,0.05)",
                    border: isActive
                      ? "1px solid rgba(229,154,60,0.35)"
                      : "1px solid transparent",
                  }}
                >
                  <img
                    src={service.iconSrc}
                    alt=""
                    style={{
                      width: 22,
                      height: 22,
                      objectFit: "contain",
                      opacity: isActive ? 1 : 0.6,
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0 z-10">
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: isActive ? "#EAE5DC" : "rgba(234,229,220,0.7)",
                    }}
                    className="md:text-[15px]"
                  >
                    {service.title}
                  </div>
                  <div
                    className="truncate hidden md:block"
                    style={{
                      fontSize: "11px",
                      color: isActive
                        ? "#E59A3C"
                        : "rgba(234,229,220,0.38)",
                      marginTop: 2,
                    }}
                  >
                    {service.tagline}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Details Area */}
      <div className="flex-1 overflow-y-auto relative custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-10 max-w-3xl"
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center relative"
                style={{
                  background: "rgba(229,154,60,0.12)",
                  border: "1px solid rgba(229,154,60,0.3)",
                }}
              >
                <img
                  src={activeService.iconSrc}
                  alt=""
                  style={{ width: 28, height: 28, objectFit: "contain" }}
                />
              </div>
              <div>
                <h1
                  style={{
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    fontSize: "32px",
                    fontWeight: 700,
                    color: "#EAE5DC",
                    lineHeight: 1.1,
                  }}
                >
                  {activeService.title}
                </h1>
                <div
                  style={{
                    fontSize: "13px",
                    color: activeService.color,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: 6,
                    fontWeight: 600,
                  }}
                >
                  {activeService.tagline}
                </div>
              </div>
            </div>

            <p
              style={{
                fontSize: "15px",
                color: "rgba(234,229,220,0.7)",
                lineHeight: 1.7,
                marginBottom: 40,
              }}
            >
              {activeService.description}
            </p>

            {/* Grid Layout for details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Key Offerings */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div
                    style={{
                      width: 4,
                      height: 16,
                      background: activeService.color,
                      borderRadius: 2,
                    }}
                  />
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#EAE5DC",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Key Offerings
                  </h3>
                </div>
                <ul className="space-y-4">
                  {activeService.offerings.map((offering, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle
                        size={16}
                        color={activeService.color}
                        className="shrink-0 mt-0.5"
                      />
                      <span
                        style={{
                          fontSize: "14px",
                          color: "rgba(234,229,220,0.8)",
                          lineHeight: 1.5,
                        }}
                      >
                        {offering}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Tools & Tech */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div
                    style={{
                      width: 4,
                      height: 16,
                      background: activeService.color,
                      borderRadius: 2,
                    }}
                  />
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#EAE5DC",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Arsenal (Tech Stack)
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.tools.map((tool, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{
                        background: "rgba(234,229,220,0.03)",
                        border: "1px solid rgba(234,229,220,0.07)",
                      }}
                    >
                      <div style={{ color: activeService.color }}>
                        {tool.icon}
                      </div>
                      <span
                        style={{
                          fontSize: "13px",
                          color: "rgba(234,229,220,0.88)",
                          fontWeight: 500,
                        }}
                      >
                        {tool.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Implementation Process */}
            <div
              className="mt-10 pt-10"
              style={{ borderTop: "1px solid rgba(234,229,220,0.07)" }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div
                  style={{
                    width: 4,
                    height: 16,
                    background: activeService.color,
                    borderRadius: 2,
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#EAE5DC",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Standard Execution Process
                </h3>
              </div>

              <div className="flex flex-col md:flex-row gap-4 relative">
                {/* Connecting line */}
                <div className="hidden md:block absolute top-6 left-6 right-6 h-px bg-[#EAE5DC]/10 z-0" />

                {activeService.process.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="flex-1 relative z-10"
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0"
                      style={{
                        background: "#241F21",
                        border: `1.5px solid ${activeService.color}`,
                        color: activeService.color,
                        fontSize: "14px",
                        fontWeight: 700,
                      }}
                    >
                      0{idx + 1}
                    </div>
                    <div className="text-center md:text-left">
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#EAE5DC",
                          marginBottom: 4,
                        }}
                      >
                        {step}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
