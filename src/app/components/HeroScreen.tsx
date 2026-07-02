import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChevronRight, Download, User } from "lucide-react";
import { Section } from "./Navigation";

interface HeroScreenProps {
  onNavigate: (section: Section) => void;
}

export function HeroScreen({ onNavigate }: HeroScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;

    const draw = () => {
      t += 0.003;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Grid lines
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      for (let x = 0; x < W; x += gridSize) {
        const alpha = 0.04 + 0.02 * Math.sin(x * 0.02 + t);
        ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += gridSize) {
        const alpha = 0.04 + 0.02 * Math.sin(y * 0.02 + t);
        ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Mountain silhouettes at bottom
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(W * 0.05, H * 0.55);
      ctx.lineTo(W * 0.15, H * 0.4);
      ctx.lineTo(W * 0.25, H * 0.58);
      ctx.lineTo(W * 0.35, H * 0.35);
      ctx.lineTo(W * 0.45, H * 0.52);
      ctx.lineTo(W * 0.55, H * 0.3);
      ctx.lineTo(W * 0.65, H * 0.48);
      ctx.lineTo(W * 0.75, H * 0.38);
      ctx.lineTo(W * 0.85, H * 0.55);
      ctx.lineTo(W * 0.95, H * 0.42);
      ctx.lineTo(W, H * 0.5);
      ctx.lineTo(W, H);
      ctx.closePath();
      const mountainGrad = ctx.createLinearGradient(0, H * 0.3, 0, H);
      mountainGrad.addColorStop(0, "rgba(139,92,246,0.15)");
      mountainGrad.addColorStop(0.5, "rgba(0,212,255,0.06)");
      mountainGrad.addColorStop(1, "rgba(0,0,0,0.5)");
      ctx.fillStyle = mountainGrad;
      ctx.fill();

      // Floating islands
      const islands = [
        { x: W * 0.2, y: H * 0.25, r: 50 },
        { x: W * 0.75, y: H * 0.2, r: 35 },
        { x: W * 0.9, y: H * 0.35, r: 25 },
      ];
      islands.forEach(({ x, y, r }, i) => {
        const floatY = y + Math.sin(t + i * 1.5) * 6;
        const ig = ctx.createRadialGradient(x, floatY, 0, x, floatY, r);
        ig.addColorStop(0, "rgba(0,212,255,0.15)");
        ig.addColorStop(0.6, "rgba(139,92,246,0.08)");
        ig.addColorStop(1, "transparent");
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(x, floatY, r, r * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Glow
        ctx.shadowColor = "#00D4FF";
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.ellipse(x, floatY + r * 0.2, r * 0.6, r * 0.15, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,212,255,0.1)";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Center radial bloom
      const bloom = ctx.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, W * 0.4);
      bloom.addColorStop(0, "rgba(139,92,246,0.08)");
      bloom.addColorStop(0.5, "rgba(0,212,255,0.03)");
      bloom.addColorStop(1, "transparent");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, W, H);

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const stats = [
    { label: "Level", value: "20" },
    { label: "Class", value: "Full Stack" },
    { label: "Guild", value: "KES' Shroff" },
    { label: "Quests", value: "5 Done" },
  ];

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center" style={{ background: "#050505" }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 md:px-12 pt-8 md:pt-0">
        {/* Class badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 mb-6"
        >
          <div
            className="px-3 py-1 rounded"
            style={{
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.25)",
              fontSize: "10px",
              letterSpacing: "0.25em",
              color: "#00D4FF",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Full Stack Developer
          </div>
          <div
            className="px-3 py-1 rounded"
            style={{
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.25)",
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "#8B5CF6",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            ⚔ Level 20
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
            background: "linear-gradient(135deg, #ffffff 30%, rgba(255,255,255,0.5) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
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
            background: "linear-gradient(135deg, #00D4FF 0%, #8B5CF6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: 24,
          }}
        >
          MISTRY
        </motion.h1>

        {/* Current objective */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.25em",
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase",
              marginBottom: 6,
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
            }}
          >
            Current Objective
          </div>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.7)", lineHeight: 1.5, fontFamily: "'Inter', system-ui, sans-serif", maxWidth: 420 }}>
            Building modern software experiences. Mumbai, India.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-4 md:gap-6 mb-10"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: 2 }}>
                {s.label}
              </div>
              <div style={{ fontSize: "13px", color: "#00D4FF", fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: 600 }}>
                {s.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-3"
        >
          <button
            onClick={() => onNavigate("quests")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all"
            style={{
              background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
              color: "#000",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              boxShadow: "0 0 30px rgba(0,212,255,0.4)",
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
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#ffffff",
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

          <button
            className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all"
            style={{
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.3)",
              color: "#8B5CF6",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            <Download size={16} />
            Download Resume
          </button>
        </motion.div>
      </div>

      {/* Right side decorative element */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: 300, height: 400 }}
      >
        {/* Futuristic HUD circle */}
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: 280,
              height: 280,
              borderRadius: "50%",
              border: "1px solid rgba(0,212,255,0.15)",
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: "1px solid rgba(139,92,246,0.2)",
              borderTopColor: "#8B5CF6",
            }}
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: 160,
              height: 160,
              borderRadius: "50%",
              border: "1px solid rgba(0,212,255,0.1)",
              borderRightColor: "#00D4FF",
              boxShadow: "0 0 20px rgba(0,212,255,0.1)",
            }}
          />
          {/* Center gem */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.3), rgba(0,212,255,0.3), rgba(139,92,246,0.5))",
              boxShadow: "0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(139,92,246,0.3)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
