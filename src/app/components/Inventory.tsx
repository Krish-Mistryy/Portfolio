import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Rarity = "Legendary" | "Epic" | "Rare";

interface Item {
  id: string;
  name: string;
  rarity: Rarity;
  icon: string;
  description: string;
  proficiency: number;
}

const RARITY_STYLES: Record<
  Rarity,
  { border: string; badge: string; bg: string; text: string }
> = {
  Legendary: {
    border: "rgba(229,154,60,0.5)",
    badge: "#E59A3C",
    bg: "rgba(229,154,60,0.08)",
    text: "#E59A3C",
  },
  Epic: {
    border: "rgba(212,180,131,0.45)",
    badge: "#D4B483",
    bg: "rgba(212,180,131,0.07)",
    text: "#D4B483",
  },
  Rare: {
    border: "rgba(234,229,220,0.35)",
    badge: "#EAE5DC",
    bg: "rgba(234,229,220,0.05)",
    text: "#EAE5DC",
  },
};

const ITEMS: Item[] = [
  // Legendary
  { id: "react", name: "React", rarity: "Legendary", icon: "⚛", description: "Master-tier UI library for crafting dynamic interfaces. Core weapon in every battle.", proficiency: 92 },
  { id: "nodejs", name: "Node.js", rarity: "Legendary", icon: "⬡", description: "Legendary runtime engine powering server-side JavaScript at scale.", proficiency: 87 },
  { id: "python", name: "Python", rarity: "Legendary", icon: "Py", description: "Versatile arcane language for scripting, data manipulation, and backend power.", proficiency: 90 },
  { id: "javascript", name: "JavaScript", rarity: "Legendary", icon: "JS", description: "The foundational rune of the web. Mastery unlocks all other frontend arts.", proficiency: 92 },

  // Epic
  { id: "mongodb", name: "MongoDB", rarity: "Epic", icon: "DB", description: "Epic document database. Flexible schemas for modern NoSQL architecture.", proficiency: 85 },
  { id: "mysql", name: "MySQL", rarity: "Epic", icon: "SQL", description: "Relational database arsenal. Structured queries for rock-solid data integrity.", proficiency: 82 },
  { id: "express", name: "Express", rarity: "Epic", icon: "Ex", description: "Lightweight web framework for Node.js. Routing and middleware made elegant.", proficiency: 86 },
  { id: "flask", name: "Flask", rarity: "Epic", icon: "Fl", description: "Python micro-framework. Minimalist power for rapid API deployment.", proficiency: 80 },

  // Rare
  { id: "git", name: "Git", rarity: "Rare", icon: "◈", description: "Version control spell. Every commit is a save point in the developer's journey.", proficiency: 88 },
  { id: "github", name: "GitHub", rarity: "Rare", icon: "⊕", description: "The grand repository hall. Collaboration forge for open source contributions.", proficiency: 87 },
  { id: "vscode", name: "VS Code", rarity: "Rare", icon: "◧", description: "Primary combat IDE. Customized with extensions for maximum developer efficiency.", proficiency: 95 },
  { id: "vercel", name: "Vercel", rarity: "Rare", icon: "▲", description: "Deployment portal for instant web deployment with zero-config setup.", proficiency: 82 },
];

function InventorySlot({ item, delay }: { item: Item; delay: number }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const style = RARITY_STYLES[item.rarity];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div
        className="relative flex flex-col items-center justify-center rounded-2xl cursor-pointer transition-all"
        style={{
          width: "100%",
          aspectRatio: "1",
          background: showTooltip ? style.bg : "rgba(234,229,220,0.03)",
          border: `1px solid ${showTooltip ? style.border : "rgba(234,229,220,0.08)"}`,
          transition: "all 0.25s ease",
          padding: "16px 8px",
        }}
      >
        {/* Rarity corner indicator */}
        <div
          className="absolute top-2.5 right-2.5"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: style.badge,
          }}
        />

        {/* Icon */}
        <div
          className="flex items-center justify-center rounded-xl mb-2"
          style={{
            width: 44,
            height: 44,
            background: `${style.badge}18`,
            border: `1px solid ${style.badge}33`,
            fontSize: item.icon.length > 2 ? 12 : 20,
            fontWeight: 700,
            color: style.badge,
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
          }}
        >
          {item.icon}
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: "11px",
            color: showTooltip ? "#EAE5DC" : "rgba(234,229,220,0.65)",
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontWeight: 600,
            textAlign: "center",
            letterSpacing: "0.03em",
            lineHeight: 1.2,
            transition: "color 0.2s",
          }}
        >
          {item.name}
        </div>
      </div>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 rounded-xl p-4"
            style={{
              bottom: "calc(100% + 8px)",
              left: "50%",
              transform: "translateX(-50%)",
              width: 200,
              background: "rgba(26,22,24,0.97)",
              border: `1px solid ${style.border}`,
              backdropFilter: "blur(20px)",
              boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
              pointerEvents: "none",
            }}
          >
            {/* Rarity badge */}
            <div
              className="inline-flex items-center px-2 py-0.5 rounded mb-2"
              style={{
                background: `${style.badge}1A`,
                border: `1px solid ${style.badge}40`,
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: style.text,
                textTransform: "uppercase",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              {item.rarity}
            </div>

            <div
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                color: "#EAE5DC",
                marginBottom: 6,
              }}
            >
              {item.name}
            </div>

            <p
              style={{
                fontSize: "11px",
                color: "rgba(234,229,220,0.55)",
                lineHeight: 1.6,
                fontFamily: "'Inter', system-ui, sans-serif",
                marginBottom: 10,
              }}
            >
              {item.description}
            </p>

            {/* Proficiency bar */}
            <div
              style={{
                fontSize: "10px",
                color: style.text,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              Proficiency: {item.proficiency}%
            </div>
            <div
              style={{
                height: 3,
                background: "rgba(234,229,220,0.08)",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${item.proficiency}%`,
                  height: "100%",
                  background: style.badge,
                  borderRadius: 2,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Inventory() {
  const legendary = ITEMS.filter((i) => i.rarity === "Legendary");
  const epic = ITEMS.filter((i) => i.rarity === "Epic");
  const rare = ITEMS.filter((i) => i.rarity === "Rare");

  return (
    <div
      className="w-full h-full overflow-y-auto custom-scrollbar"
      style={{ background: "#241F21" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 20%, rgba(229,154,60,0.05) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 py-8 md:py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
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
            // INVENTORY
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
            Tech Arsenal
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "rgba(234,229,220,0.45)",
              marginTop: 6,
            }}
          >
            {ITEMS.length} items collected · Hover to inspect
          </p>
        </motion.div>

        {/* Legendary section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#E59A3C",
              }}
            />
            <span
              style={{
                fontSize: "10px",
                letterSpacing: "0.3em",
                color: "#E59A3C",
                textTransform: "uppercase",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              Legendary
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "rgba(229,154,60,0.18)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {legendary.map((item, idx) => (
              <InventorySlot key={item.id} item={item} delay={idx * 0.06} />
            ))}
          </div>
        </div>

        {/* Epic section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#D4B483",
              }}
            />
            <span
              style={{
                fontSize: "10px",
                letterSpacing: "0.3em",
                color: "#D4B483",
                textTransform: "uppercase",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              Epic
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "rgba(212,180,131,0.18)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {epic.map((item, idx) => (
              <InventorySlot
                key={item.id}
                item={item}
                delay={0.24 + idx * 0.06}
              />
            ))}
          </div>
        </div>

        {/* Rare section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#EAE5DC",
              }}
            />
            <span
              style={{
                fontSize: "10px",
                letterSpacing: "0.3em",
                color: "#EAE5DC",
                textTransform: "uppercase",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              Rare
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "rgba(234,229,220,0.15)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {rare.map((item, idx) => (
              <InventorySlot
                key={item.id}
                item={item}
                delay={0.48 + idx * 0.06}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
