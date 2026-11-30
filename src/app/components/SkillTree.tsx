import { useState } from "react";
import { motion } from "motion/react";

interface SkillNode {
  id: string;
  label: string;
  x: number;
  y: number;
  category: "core" | "languages" | "frameworks" | "databases" | "tools";
  parent?: string;
}

const NODES: SkillNode[] = [
  // Core
  { id: "prog", label: "Programming", x: 500, y: 300, category: "core" },

  // Hub nodes
  { id: "lang-hub", label: "Languages", x: 500, y: 130, category: "languages", parent: "prog" },
  { id: "fw-hub", label: "Frameworks", x: 760, y: 300, category: "frameworks", parent: "prog" },
  { id: "db-hub", label: "Databases", x: 500, y: 470, category: "databases", parent: "prog" },
  { id: "tool-hub", label: "Tools", x: 240, y: 300, category: "tools", parent: "prog" },

  // Languages
  { id: "js", label: "JavaScript", x: 260, y: 60, category: "languages", parent: "lang-hub" },
  { id: "py", label: "Python", x: 380, y: 40, category: "languages", parent: "lang-hub" },
  { id: "java", label: "Java", x: 500, y: 32, category: "languages", parent: "lang-hub" },
  { id: "cpp", label: "C++", x: 620, y: 40, category: "languages", parent: "lang-hub" },
  { id: "html", label: "HTML", x: 680, y: 72, category: "languages", parent: "lang-hub" },
  { id: "css", label: "CSS", x: 740, y: 100, category: "languages", parent: "lang-hub" },
  { id: "sql", label: "SQL", x: 360, y: 62, category: "databases", parent: "lang-hub" },

  // Frameworks
  { id: "react", label: "React.js", x: 870, y: 180, category: "frameworks", parent: "fw-hub" },
  { id: "node", label: "Node.js", x: 900, y: 270, category: "frameworks", parent: "fw-hub" },
  { id: "express", label: "Express.js", x: 900, y: 350, category: "frameworks", parent: "fw-hub" },
  { id: "flask", label: "Flask", x: 870, y: 430, category: "frameworks", parent: "fw-hub" },

  // Databases
  { id: "mongo", label: "MongoDB", x: 400, y: 560, category: "databases", parent: "db-hub" },
  { id: "mysql", label: "MySQL", x: 600, y: 560, category: "databases", parent: "db-hub" },

  // Tools
  { id: "git", label: "Git", x: 100, y: 200, category: "tools", parent: "tool-hub" },
  { id: "github", label: "GitHub", x: 80, y: 290, category: "tools", parent: "tool-hub" },
  { id: "vscode", label: "VS Code", x: 90, y: 380, category: "tools", parent: "tool-hub" },
  { id: "vercel", label: "Vercel", x: 130, y: 455, category: "tools", parent: "tool-hub" },
];

const CATEGORY_COLORS: Record<string, { node: string; text: string }> = {
  core: { node: "#EAE5DC", text: "#241F21" },
  languages: { node: "#E59A3C", text: "#241F21" },
  frameworks: { node: "#D4B483", text: "#241F21" },
  databases: { node: "#C27D38", text: "#EAE5DC" },
  tools: { node: "#A89F96", text: "#241F21" },
};

const HUB_RADIUS: Record<string, number> = {
  prog: 36,
  "lang-hub": 22,
  "fw-hub": 22,
  "db-hub": 22,
  "tool-hub": 22,
};

function getEdges(nodes: SkillNode[]) {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return nodes
    .filter((n) => n.parent)
    .map((n) => ({
      from: nodeMap[n.parent!],
      to: n,
    }));
}

export function SkillTree() {
  const [hovered, setHovered] = useState<string | null>(null);
  const edges = getEdges(NODES);

  const vb = "0 0 1000 600";

  return (
    <div
      className="w-full h-full overflow-hidden relative"
      style={{ background: "#241F21" }}
    >
      {/* Subtle warm radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(229,154,60,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 p-4 md:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.4em",
              color: "#E59A3C",
              textTransform: "uppercase",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              marginBottom: 4,
            }}
          >
            // SKILL TREE
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#EAE5DC",
              letterSpacing: "-0.01em",
              lineHeight: 1,
            }}
          >
            Technology Mastery
          </h2>
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 md:gap-4 mb-4">
          {Object.entries(CATEGORY_COLORS).map(([cat, colors]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: colors.node,
                }}
              />
              <span
                style={{
                  fontSize: "10px",
                  color: "rgba(234,229,220,0.45)",
                  textTransform: "capitalize",
                  letterSpacing: "0.05em",
                }}
              >
                {cat}
              </span>
            </div>
          ))}
        </div>

        {/* SVG Tree */}
        <div
          className="rounded-2xl overflow-x-auto overflow-y-hidden custom-scrollbar"
          style={{
            background: "rgba(234,229,220,0.025)",
            border: "1px solid rgba(234,229,220,0.07)",
            backdropFilter: "blur(16px)",
          }}
        >
          <svg
            viewBox={vb}
            className="w-full"
            style={{
              height: "calc(100vh - 260px)",
              minHeight: 400,
              maxHeight: 560,
              minWidth: 800,
            }}
          >
            {/* Edges */}
            {edges.map((edge, idx) => {
              const isHovered =
                hovered === edge.to.id || hovered === edge.from.id;
              const colors = CATEGORY_COLORS[edge.to.category];
              return (
                <motion.line
                  key={idx}
                  x1={edge.from.x}
                  y1={edge.from.y}
                  x2={edge.to.x}
                  y2={edge.to.y}
                  stroke={isHovered ? colors.node : `${colors.node}38`}
                  strokeWidth={isHovered ? 2 : 1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.3 + idx * 0.03 }}
                  style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                />
              );
            })}

            {/* Nodes */}
            {NODES.map((node, idx) => {
              const colors = CATEGORY_COLORS[node.category];
              const r = HUB_RADIUS[node.id] ?? 14;
              const isCore = node.id === "prog";
              const isHub = [
                "lang-hub",
                "fw-hub",
                "db-hub",
                "tool-hub",
              ].includes(node.id);
              const isHovered = hovered === node.id;

              return (
                <motion.g
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.4 + idx * 0.04,
                    type: "spring",
                  }}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(node.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Outer ring for hubs/core */}
                  {(isCore || isHub) && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={r + 6}
                      fill="none"
                      stroke={colors.node}
                      strokeWidth="1"
                      strokeOpacity={0.25}
                      animate={{ r: [r + 6, r + 9, r + 6] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {/* Subtle halo */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r + 3}
                    fill={colors.node}
                    opacity={isHovered ? 0.2 : 0.08}
                    style={{ transition: "opacity 0.3s" }}
                  />

                  {/* Main circle */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r}
                    fill={isCore ? "#E59A3C" : colors.node}
                    opacity={isCore ? 1 : 0.9}
                    stroke={isHovered ? "#EAE5DC" : "transparent"}
                    strokeWidth={1.5}
                    style={{ transition: "all 0.2s" }}
                  />

                  {/* Label */}
                  <text
                    x={node.x}
                    y={node.y + (isCore ? 52 : isHub ? 36 : 26)}
                    textAnchor="middle"
                    fill={isHovered ? "#EAE5DC" : "rgba(234,229,220,0.72)"}
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontSize: isCore ? 13 : isHub ? 11 : 9,
                      fontWeight: isCore || isHub ? 700 : 500,
                      transition: "fill 0.2s",
                    }}
                  >
                    {node.label}
                  </text>

                  {/* Core icon */}
                  {isCore && (
                    <text
                      x={node.x}
                      y={node.y + 6}
                      textAnchor="middle"
                      fill="#241F21"
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      }}
                    >
                      {"</>"}
                    </text>
                  )}
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Hover tooltip */}
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-8 left-8 px-4 py-2 rounded-lg"
            style={{
              background: "rgba(26,22,24,0.92)",
              border: "1px solid rgba(229,154,60,0.35)",
              backdropFilter: "blur(12px)",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color: "#E59A3C",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              {NODES.find((n) => n.id === hovered)?.label} — UNLOCKED
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
