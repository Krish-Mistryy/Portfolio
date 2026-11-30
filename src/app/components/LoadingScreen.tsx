import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const STEPS = [
  "Initializing Developer...",
  "Loading Character Data...",
  "Loading Skills...",
  "Loading Experience...",
  "Loading Quests...",
  "World Ready.",
];

const hexToRgb = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
};

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const handleComplete = useCallback(() => {
    setDone(true);
    setTimeout(onComplete, 600);
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = ["#E59A3C", "#D4B483", "#EAE5DC", "#E59A3C"];
    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      rgb: { r: number; g: number; b: number };
    };
    const particles: Particle[] = Array.from({ length: 140 }, () => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.6 + 0.3,
        opacity: Math.random() * 0.4 + 0.08,
        color,
        rgb: hexToRgb(color),
      };
    });

    const startTime = Date.now();

    const draw = () => {
      const elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle warm light rays
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + elapsed * 0.00008;
        const rx = canvas.width / 2 + Math.cos(angle) * canvas.width * 0.35;
        const ry = canvas.height / 2 + Math.sin(angle) * canvas.height * 0.35;
        const grad = ctx.createLinearGradient(canvas.width / 2, canvas.height / 2, rx, ry);
        if (i % 2 === 0) {
          grad.addColorStop(0, "rgba(229,154,60,0.05)");
        } else {
          grad.addColorStop(0, "rgba(234,229,220,0.03)");
        }
        grad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, canvas.height / 2);
        ctx.lineTo(rx, ry);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 30;
        ctx.stroke();
      }

      // Warm radial fog
      const fog = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.5
      );
      fog.addColorStop(0, "rgba(229,154,60,0.04)");
      fog.addColorStop(0.5, "rgba(234,229,220,0.015)");
      fog.addColorStop(1, "transparent");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.rgb.r},${p.rgb.g},${p.rgb.b},${p.opacity})`;
        ctx.fill();
      });

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(229,154,60,${(1 - dist / 90) * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    const TOTAL = 3800;
    const stepDuration = TOTAL / STEPS.length;
    const timers: ReturnType<typeof setTimeout>[] = [];

    STEPS.forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          setCurrentStep(idx);
          setProgress(Math.round(((idx + 1) / STEPS.length) * 100));
        }, idx * stepDuration)
      );
    });

    timers.push(setTimeout(handleComplete, TOTAL + 300));

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      timers.forEach(clearTimeout);
    };
  }, [handleComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "#241F21" }}
        >
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-md px-8">
            {/* Brand mark */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div
                className="uppercase tracking-[0.5em] mb-1"
                style={{
                  color: "#E59A3C",
                  fontSize: "11px",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  fontWeight: 600,
                }}
              >
                KRISH MISTRY
              </div>
              <div
                className="tracking-[0.2em] uppercase"
                style={{ color: "rgba(234,229,220,0.35)", fontSize: "10px" }}
              >
                Midnight Studio v2.0
              </div>
            </motion.div>

            {/* Rotating rings */}
            <motion.div
              className="relative flex items-center justify-center"
              style={{ width: 80, height: 80 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border"
                style={{ borderColor: "rgba(229,154,60,0.4)" }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute rounded-full border"
                style={{
                  width: 56,
                  height: 56,
                  borderColor: "rgba(234,229,220,0.22)",
                }}
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-3.5 h-3.5 rounded-full"
                style={{ background: "#E59A3C" }}
              />
            </motion.div>

            {/* Loading steps list */}
            <div className="w-full space-y-2">
              {STEPS.map(
                (step, idx) =>
                  idx <= currentStep && (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: idx === currentStep ? 1 : 0.3 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-3"
                      style={{
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        fontSize: "13px",
                      }}
                    >
                      <span style={{ color: "#E59A3C" }}>›</span>
                      <span
                        style={{
                          color:
                            idx === currentStep
                              ? "#EAE5DC"
                              : "rgba(234,229,220,0.35)",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {step}
                      </span>
                      {idx === currentStep && (
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                          style={{ color: "#E59A3C" }}
                        >
                          _
                        </motion.span>
                      )}
                    </motion.div>
                  )
              )}
            </div>

            {/* Progress bar */}
            <div className="w-full">
              <div
                className="flex justify-between mb-2"
                style={{
                  fontSize: "10px",
                  color: "rgba(234,229,220,0.38)",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                <span>LOADING WORLD</span>
                <span>{progress}%</span>
              </div>
              <div
                className="w-full relative overflow-hidden rounded-full"
                style={{ height: "2px", background: "rgba(234,229,220,0.08)" }}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ background: "#E59A3C" }}
                />
              </div>
              <div
                className="w-full mt-1"
                style={{ height: "1px", background: "rgba(234,229,220,0.03)" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
