/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { InputForm } from "./components/InputForm";
import { AnalysisDisplay } from "./components/AnalysisDisplay";
import { analyzeRelationship } from "./services/ai";
import { AnalysisResponse } from "./types";
import { Sparkles, BrainCircuit } from "lucide-react";

export default function App() {
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (chat: string | { data: string; mimeType: string }, relationshipType: string, context: string, intuition: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeRelationship(chat, relationshipType, context, intuition);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setError("AI 专家暂时无法从这段对话中提取洞察，请尝试补充更多细节。");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen text-zinc-900 selection:bg-sky-500/30 font-sans overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none">
        <div className="dot-overlay"></div>
      </div>

      <div className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="relative z-10 px-8 pt-6 flex justify-between items-center pb-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center shadow-2xl shadow-zinc-400">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-zinc-900">
              潜台词翻译器 <span className="text-xs font-mono opacity-30 ml-2">v2.4</span>
            </h1>
          </motion.div>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden md:block">
              <p className="text-[10px] uppercase tracking-widest text-zinc-900 font-bold">Encrypted Analysis</p>
              <p className="text-xs text-zinc-400 font-mono">REL-0421-GEN</p>
            </div>
          </div>
        </header>

        <main className="relative flex-grow p-6 md:p-10 lg:px-20 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {!analysis ? (
              <motion.div
                key="input"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <InputForm 
                  onAnalyze={handleAnalyze} 
                  isAnalyzing={isAnalyzing} 
                />
              </motion.div>
            ) : (
              <motion.div
                key="display"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AnalysisDisplay 
                  data={analysis} 
                  onReset={handleReset} 
                />
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center text-sm"
            >
              {error}
            </motion.div>
          )}
        </main>

        {/* Footer */}
        <footer className="w-full px-8 py-3 bg-white/20 backdrop-blur-md flex justify-between text-[10px] tracking-widest text-zinc-400 mt-auto">
          <div className="flex space-x-6">
            <span className="hidden sm:inline">ENCRYPTED_DATA_ANALYSIS_ENABLED</span>
            <span>AI_MODEL: EMPATHY_SURGEON_V4</span>
          </div>
          <div>© 2026 RELATIONSHIP_LABS // COLD LOGIC, WARM HEART</div>
        </footer>
      </div>
    </div>
  );
}
