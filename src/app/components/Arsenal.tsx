import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Inventory } from "./Inventory";
import { SkillTree } from "./SkillTree";
import { LayoutGrid, Network } from "lucide-react";
import { playClickSound, playHoverSound } from "../../utils/audio";

export function Arsenal() {
  const [activeTab, setActiveTab] = useState<"inventory" | "tree">("inventory");

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden">
      {/* Background that fits both */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, #050505 0%, #080510 100%)",
        }}
      />
      
      {/* Tab Header (Overlay) */}
      <div className="relative z-20 flex justify-center pt-6 pb-2">
        <div 
          className="flex p-1 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
          }}
        >
          <button
            onClick={() => {
              setActiveTab("inventory");
              playClickSound();
            }}
            onMouseEnter={playHoverSound}
            className="flex items-center gap-2 px-6 py-2 rounded-lg transition-all"
            style={{
              background: activeTab === "inventory" ? "rgba(255,255,255,0.1)" : "transparent",
              color: activeTab === "inventory" ? "#fff" : "rgba(255,255,255,0.5)",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            <LayoutGrid size={14} />
            Inventory Grid
          </button>
          
          <button
            onClick={() => {
              setActiveTab("tree");
              playClickSound();
            }}
            onMouseEnter={playHoverSound}
            className="flex items-center gap-2 px-6 py-2 rounded-lg transition-all"
            style={{
              background: activeTab === "tree" ? "rgba(139,92,246,0.15)" : "transparent",
              color: activeTab === "tree" ? "#A78BFA" : "rgba(255,255,255,0.5)",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            <Network size={14} />
            Skill Tree
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {activeTab === "inventory" && (
            <motion.div
              key="inventory"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Inventory />
            </motion.div>
          )}
          {activeTab === "tree" && (
            <motion.div
              key="tree"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <SkillTree />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
