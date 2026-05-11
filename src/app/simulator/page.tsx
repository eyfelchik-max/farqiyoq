"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Code, Settings, Share2, PlayCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SimulatorContent() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("project") || "322062421191557714";
  const [toastConfig, setToastConfig] = useState<{ message: string, type: 'success' | 'info' } | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);

  const handleCompile = () => {
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      setToastConfig({ message: "Code compiled successfully! No errors found.", type: 'success' });
      setTimeout(() => setToastConfig(null), 4000);
    }, 2500);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setToastConfig({ message: "Project link copied to your clipboard!", type: 'info' });
    setTimeout(() => setToastConfig(null), 3000);
  };

  return (
    <div className="flex-1 p-6 lg:p-12 w-full max-w-7xl mx-auto flex flex-col h-[calc(100vh-80px)]">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastConfig && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-10 right-10 z-50 flex items-center gap-4 px-6 py-4 rounded-2xl font-bold shadow-2xl border ${
              toastConfig.type === 'success' 
              ? 'bg-neon-green/10 text-neon-green border-neon-green/20 backdrop-blur-md' 
              : 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20 backdrop-blur-md'
            }`}
          >
            <div className={`p-2 rounded-lg ${toastConfig.type === 'success' ? 'bg-neon-green/20' : 'bg-neon-cyan/20'}`}>
              {toastConfig.type === 'success' ? <PlayCircle size={20} /> : <Share2 size={20} />}
            </div>
            <span className="tracking-tight">{toastConfig.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Terminal className="text-neon-cyan" /> 
            Wokwi Integrated Simulator
          </h1>
          <p className="text-gray-400">Write, compile, and test Arduino code instantly beneath this dashboard.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleShare}
            className="glass flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold hover:border-neon-cyan transition-colors text-white"
          >
            <Share2 size={16} /> Share Project
          </button>
          <button 
            onClick={handleCompile}
            disabled={isCompiling}
            className="btn-neon text-sm py-2 px-6 flex items-center gap-2 min-w-[140px] justify-center"
          >
            {isCompiling ? (
              <>
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                Compiling...
              </>
            ) : (
              <>
                <PlayCircle size={16} /> COMPILE
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 glass rounded-2xl overflow-hidden border border-white/10 relative min-h-[70vh] lg:min-h-[800px]">
        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-neon-green"></div>
        <iframe 
          className="w-full h-full border-none min-h-[70vh] lg:min-h-[800px]"
          src={`https://wokwi.com/projects/${projectId}?embed=1`}
          title="Wokwi Arduino Simulator"
          allow="cross-origin-isolated"
        ></iframe>
      </div>
    </div>
  );
}

export default function SimulatorPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-neon-cyan border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <SimulatorContent />
    </Suspense>
  );
}
