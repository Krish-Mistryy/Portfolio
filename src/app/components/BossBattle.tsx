import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Download, Mail, Briefcase } from "lucide-react";
import { playShootSound, playSuccessSound } from "../../utils/audio";

export function BossBattle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [message, setMessage] = useState("");
  const [isAttacking, setIsAttacking] = useState(false);
  const [isDefeated, setIsDefeated] = useState(false);

  const chargeLevel = Math.min(1, message.length / 50); // Fully charged at 50 chars

  const handleAttack = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.length < 5) return;
    setIsAttacking(true);
    playShootSound();
    
    // Simulate API call / attack animation
    setTimeout(() => {
      setIsAttacking(false);
      setIsDefeated(true);
      playSuccessSound();
      setMessage(""); // Clear message
      // Note: Ideally, you'd send the message to a backend or email service here.
    }, 1500);
  };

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
      t += 0.005;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Stars
      for (let i = 0; i < 120; i++) {
        const x = ((Math.sin(i * 1.618 + t * 0.05) * 0.5 + 0.5) * W + t * 0.3 * (i % 5)) % W;
        const y = ((Math.cos(i * 2.718) * 0.5 + 0.5) * H);
        const size = (i % 3 === 0) ? 1.5 : 0.8;
        const opacity = 0.3 + 0.4 * Math.sin(i * 0.5 + t * 2);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${opacity})`;
        ctx.fill();
      }

      // Distant castle silhouette
      const castleX = W * 0.5;
      const castleY = H * 0.55;
      const castleW = 200;
      const castleH = 160;

      // Castle glow
      const castleGlow = ctx.createRadialGradient(castleX, castleY, 0, castleX, castleY, 200);
      castleGlow.addColorStop(0, `rgba(139,92,246,${0.15 + 0.05 * Math.sin(t)})`);
      castleGlow.addColorStop(0.5, "rgba(0,212,255,0.06)");
      castleGlow.addColorStop(1, "transparent");
      ctx.fillStyle = castleGlow;
      ctx.fillRect(0, 0, W, H);

      // Castle body
      ctx.fillStyle = "rgba(15,8,30,0.9)";
      ctx.fillRect(castleX - castleW / 2, castleY - castleH, castleW, castleH);

      // Castle towers
      const towerW = 30;
      const towerH = 50;
      const towers = [
        { x: castleX - castleW / 2 - towerW * 0.5, y: castleY - castleH - towerH },
        { x: castleX + castleW / 2 - towerW * 0.5, y: castleY - castleH - towerH },
        { x: castleX - 15, y: castleY - castleH - towerH - 20 },
      ];
      towers.forEach(({ x, y }) => {
        ctx.fillStyle = "rgba(10,5,25,0.95)";
        ctx.fillRect(x, y, towerW, towerH + 20);
        // Battlements
        for (let b = 0; b < 3; b++) {
          ctx.fillRect(x + b * (towerW / 3), y - 8, towerW / 3 - 2, 8);
        }
      });

      // Castle windows (glowing)
      const windows = [
        { x: castleX - 30, y: castleY - 80 },
        { x: castleX + 10, y: castleY - 80 },
        { x: castleX - 10, y: castleY - 130 },
      ];
      windows.forEach(({ x, y }) => {
        const pulse = 0.5 + 0.3 * Math.sin(t * 3 + x * 0.01);
        const wg = ctx.createRadialGradient(x, y, 0, x, y, 15);
        wg.addColorStop(0, `rgba(139,92,246,${pulse})`);
        wg.addColorStop(1, "transparent");
        ctx.fillStyle = wg;
        ctx.fillRect(x - 15, y - 15, 30, 30);
        ctx.fillStyle = `rgba(167,139,250,${pulse})`;
        ctx.fillRect(x - 5, y - 8, 10, 14);
      });

      // Ground fog
      const fogGrad = ctx.createLinearGradient(0, castleY, 0, H);
      fogGrad.addColorStop(0, "transparent");
      fogGrad.addColorStop(0.3, "rgba(139,92,246,0.08)");
      fogGrad.addColorStop(1, "rgba(0,0,0,0.6)");
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, castleY - 20, W, H - castleY + 20);

      // Ground / horizon glow
      const horizonGlow = ctx.createRadialGradient(castleX, castleY, 0, castleX, castleY, 350);
      horizonGlow.addColorStop(0, `rgba(0,212,255,${0.08 + 0.04 * Math.sin(t * 0.7)})`);
      horizonGlow.addColorStop(0.3, `rgba(139,92,246,${0.04 + 0.02 * Math.sin(t)})`);
      horizonGlow.addColorStop(1, "transparent");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, W, H);

      // Scanline effect
      for (let row = 0; row < H; row += 4) {
        ctx.fillStyle = "rgba(0,0,0,0.03)";
        ctx.fillRect(0, row, W, 2);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ background: "#020008" }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center 60%, transparent 20%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-8 max-w-2xl">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.3)",
              fontSize: "10px",
              letterSpacing: "0.3em",
              color: "#8B5CF6",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ◆
            </motion.span>
            Final Quest
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "clamp(36px, 5.5vw, 72px)",
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            marginBottom: 16,
            textShadow: "0 0 60px rgba(139,92,246,0.3)",
          }}
        >
          {isDefeated ? "Victory!" : "The Final Boss"}
          <br />
          {!isDefeated && (
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Awaits.
            </span>
          )}
        </motion.h1>

        {isDefeated ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <div style={{ fontSize: "16px", color: "#00D4FF", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              Message transmitted successfully. The recruiter has been defeated (impressed)!
            </div>
            {/* Download Resume */}
            <a
              href="/Krish Mistry Resume.pdf"
              download
              className="flex items-center gap-2 px-7 py-4 rounded-2xl transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#ffffff",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                backdropFilter: "blur(12px)",
                textDecoration: "none"
              }}
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            onSubmit={handleAttack}
            className="flex flex-col gap-4 max-w-md mx-auto"
          >
            <div className="text-left">
              <label style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                Charge Your Attack (Message)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message to charge your power..."
                rows={4}
                className="w-full mt-2 p-4 rounded-xl resize-none outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid rgba(139,92,246,${Math.max(0.2, chargeLevel)})`,
                  color: "#fff",
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: "14px",
                  boxShadow: `0 0 ${chargeLevel * 20}px rgba(139,92,246,${chargeLevel * 0.5})`
                }}
              />
            </div>

            {/* Power Gauge */}
            <div className="w-full h-2 rounded-full overflow-hidden bg-white/10 relative">
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{ background: "linear-gradient(90deg, #00D4FF, #8B5CF6)" }}
                animate={{ width: `${chargeLevel * 100}%` }}
              />
            </div>

            <div className="flex gap-4 mt-2 justify-center">
              {/* Primary: Hire Me / Cast Spell */}
              <button
                type="submit"
                disabled={isAttacking || message.length < 5}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl transition-all disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                  color: "#000",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  boxShadow: "0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(139,92,246,0.3)",
                  cursor: (isAttacking || message.length < 5) ? "not-allowed" : "pointer",
                }}
              >
                {isAttacking ? "Casting..." : "Cast Spell (Send)"}
              </button>
            </div>
          </motion.form>
        )}

        {/* Bottom info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 flex items-center justify-center gap-6"
          style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", fontFamily: "'Space Grotesk', system-ui, sans-serif", letterSpacing: "0.1em" }}
        >
          <span>Mumbai, India</span>
          <span style={{ color: "rgba(255,255,255,0.1)" }}>·</span>
          <span>BSc IT · KES' Shroff College</span>
          <span style={{ color: "rgba(255,255,255,0.1)" }}>·</span>
          <span>Available for Work</span>
        </motion.div>
      </div>
    </div>
  );
}
