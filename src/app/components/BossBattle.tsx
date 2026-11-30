import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Download } from "lucide-react";
import { playShootSound, playSuccessSound } from "../../utils/audio";

export function BossBattle() {
  const [message, setMessage] = useState("");
  const [isAttacking, setIsAttacking] = useState(false);
  const [isDefeated, setIsDefeated] = useState(false);

  const chargeLevel = Math.min(1, message.length / 50);

  const handleAttack = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.length < 5) return;
    setIsAttacking(true);
    playShootSound();

    setTimeout(() => {
      setIsAttacking(false);
      setIsDefeated(true);
      playSuccessSound();
      setMessage("");
    }, 1500);
  };

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ background: "#241F21" }}
    >
      {/* Contact scene illustration — full bleed background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/contact.png"
          alt="Midnight contact scene"
          className="w-full h-full"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Darken for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center 60%, rgba(36,31,33,0.45) 0%, rgba(36,31,33,0.82) 100%)",
          }}
        />
      </div>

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
              background: "rgba(229,154,60,0.1)",
              border: "1px solid rgba(229,154,60,0.3)",
              fontSize: "10px",
              letterSpacing: "0.3em",
              color: "#E59A3C",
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
            color: "#EAE5DC",
            marginBottom: 16,
          }}
        >
          {isDefeated ? "Victory!" : "The Final Boss"}
          <br />
          {!isDefeated && (
            <span style={{ color: "#E59A3C" }}>Awaits.</span>
          )}
        </motion.h1>

        {isDefeated ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <div
              style={{
                fontSize: "16px",
                color: "#E59A3C",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              Message transmitted successfully. The recruiter has been defeated (impressed)!
            </div>
            {/* Download Resume */}
            <a
              href="/Krish Mistry Resume.pdf"
              download
              className="flex items-center gap-2 px-7 py-4 rounded-2xl transition-all"
              style={{
                background: "rgba(234,229,220,0.06)",
                border: "1px solid rgba(229,154,60,0.3)",
                color: "#EAE5DC",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                backdropFilter: "blur(12px)",
                textDecoration: "none",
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
              <label
                style={{
                  fontSize: "11px",
                  color: "rgba(234,229,220,0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                }}
              >
                Charge Your Attack (Message)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message to charge your power..."
                rows={4}
                className="w-full mt-2 p-4 rounded-xl resize-none outline-none"
                style={{
                  background: "rgba(36,31,33,0.7)",
                  border: `1px solid rgba(229,154,60,${Math.max(0.2, chargeLevel * 0.8)})`,
                  color: "#EAE5DC",
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: "14px",
                  backdropFilter: "blur(8px)",
                }}
              />
            </div>

            {/* Power Gauge */}
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-white/10 relative">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "#E59A3C" }}
                animate={{ width: `${chargeLevel * 100}%` }}
              />
            </div>

            <div className="flex gap-4 mt-2 justify-center">
              <button
                type="submit"
                disabled={isAttacking || message.length < 5}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl transition-all disabled:opacity-50"
                style={{
                  background: "#E59A3C",
                  color: "#241F21",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor:
                    isAttacking || message.length < 5
                      ? "not-allowed"
                      : "pointer",
                  border: "none",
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
          style={{
            fontSize: "11px",
            color: "rgba(234,229,220,0.25)",
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            letterSpacing: "0.1em",
          }}
        >
          <span>Mumbai, India</span>
          <span style={{ color: "rgba(234,229,220,0.1)" }}>·</span>
          <span>BSc IT · KES' Shroff College</span>
          <span style={{ color: "rgba(234,229,220,0.1)" }}>·</span>
          <span>Available for Work</span>
        </motion.div>
      </div>
    </div>
  );
}
