import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation, type Section } from "./components/Navigation";
import { HeroScreen } from "./components/HeroScreen";
import { CharacterScreen } from "./components/CharacterScreen";
import { Arsenal } from "./components/Arsenal";
import { QuestLog } from "./components/QuestLog";
import { Services } from "./components/Services";

import { GuildHistory } from "./components/GuildHistory";

import { BossBattle } from "./components/BossBattle";
import { Menu, X } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<Section>("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (section: Section) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false);
  };

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case "hero":
        return <HeroScreen onNavigate={setActiveSection} />;
      case "character":
        return <CharacterScreen />;
      case "quests":
        return <QuestLog />;
      case "arsenal":
        return <Arsenal />;
      case "services":
        return <Services />;

      case "guild":
        return <GuildHistory />;

      case "contact":
        return <BossBattle />;
      default:
        return <HeroScreen onNavigate={setActiveSection} />;
    }
  };

  return (
    <div
      className="size-full overflow-hidden"
      style={{ background: "#241F21", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* Main app */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="size-full flex flex-col md:flex-row overflow-hidden"
        >
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between p-4 bg-[#1A1618] border-b border-[#E59A3C]/15 z-40 shrink-0">
            <div className="text-[#E59A3C] font-bold tracking-widest text-xs uppercase" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              Krish Mistry
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#EAE5DC]/70 hover:text-[#EAE5DC] p-1">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Sidebar Navigation */}
          <Navigation 
            activeSection={activeSection} 
            onNavigate={handleNavigate} 
            isOpen={isMobileMenuOpen} 
            onClose={() => setIsMobileMenuOpen(false)} 
          />

          {/* Main content area */}
          <main className="flex-1 relative overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0"
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </main>
        </motion.div>
      )}
    </div>
  );
}
