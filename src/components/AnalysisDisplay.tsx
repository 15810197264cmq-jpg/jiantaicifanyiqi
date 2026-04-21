import { motion } from "motion/react";
import { RadarChart } from "./RadarChart";
import { AnalysisResponse } from "../types";
import { Heart, Zap, Shield, Target, MessageSquare, Thermometer, User, ArrowLeft } from "lucide-react";

interface AnalysisDisplayProps {
  data: AnalysisResponse;
  onReset: () => void;
}

export function AnalysisDisplay({ data, onReset }: AnalysisDisplayProps) {
  const radarData = [
    { dimension: "权力平衡", value: data.radar_data.power_balance },
    { dimension: "亲密度", value: data.radar_data.intimacy },
    { dimension: "冲突感", value: data.radar_data.conflict },
    { dimension: "承诺度", value: data.radar_data.commitment },
    { dimension: "趣味性", value: data.radar_data.playfulness },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-12 gap-6 pb-20 pt-4"
    >
      {/* Side Panel: Relationship Score */}
      <div className="col-span-12 lg:col-span-3 flex flex-col space-y-6">
        <div className="glass-panel p-6 flex-grow flex flex-col justify-between min-h-[400px]">
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-8 font-black">关系温度计 / THERMOMETER</h2>
            <div className="relative h-48 w-full flex items-end justify-center py-4">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-black text-sky-500 blur-[2px] opacity-10 absolute">{data.details?.temperature || 0}</span>
                <span className="text-5xl font-black text-zinc-900 relative z-10">{data.details?.temperature || 0}<span className="text-lg font-light ml-1 opacity-30">°C</span></span>
              </div>
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="70" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-zinc-100" />
                <circle 
                  cx="50%" cy="50%" r="70" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-sky-500" 
                  strokeDasharray="440" 
                  strokeDashoffset={440 - (440 * (data.details?.temperature || 0)) / 100} 
                  strokeLinecap="round" 
                />
              </svg>
            </div>
            <p className="text-center mt-6 text-zinc-400 font-black tracking-[0.2em] uppercase text-[10px]">[ {data.details?.status_definition || "未知状态"} ]</p>
          </div>
          <div className="mt-8 space-y-4">
            <div className="p-5 rounded-[2rem] bg-zinc-50 border border-zinc-100 italic font-medium">
              <p className="text-[9px] text-zinc-400 uppercase mb-3 font-black tracking-widest">核心定义 / SUMMARY</p>
              <p className="text-sm leading-relaxed text-zinc-700">"{data.summary}"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Center Panel: Radar and Polarity */}
      <div className="col-span-12 lg:col-span-6 flex flex-col space-y-6">
        <div className="glass-panel p-8">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-8 font-black">五维能力雷达 / ANALYTICS</h2>
          <RadarChart data={radarData} />
          
          <div className="mt-8 grid grid-cols-2 gap-8 pt-8 border-t border-zinc-100">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest mb-1">引力中心</span>
              <span className="text-base font-bold text-zinc-900">{data.details?.power_balance_desc.split('。')[0]}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest mb-1">依恋画像</span>
              <span className="text-base font-bold text-zinc-900">{data.details?.attachment_style_desc.split('。')[0]}</span>
            </div>
          </div>
        </div>
        
        <div className="glass-panel p-8 flex-grow">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-8 font-black">潜台词翻译 / THE UNSPOKEN</h2>
          <div className="space-y-8">
            {data.details?.unspoken_translation.slice(0, 2).map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="px-3 py-1 bg-zinc-100 rounded-full text-[9px] text-zinc-500 font-black tracking-widest">REAL</div>
                  <p className="text-sm font-medium text-zinc-400 italic">"{item.original}"</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="px-3 py-1 bg-sky-500 rounded-full text-[9px] text-white font-black tracking-widest">DECODED</div>
                  <p className="text-base text-zinc-900 font-bold leading-tight underline decoration-sky-500/20 underline-offset-8 decoration-4">"{item.decoded}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel: Insights & Advice */}
      <div className="col-span-12 lg:col-span-3 flex flex-col space-y-6">
        <div className="glass-panel-heavy p-8">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-sky-500 font-black mb-6">核心发现 / INSIGHT</h2>
          <p className="text-base leading-relaxed text-zinc-900 font-bold">
            {data.key_insight}
          </p>
        </div>

        <div className="glass-panel p-8">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 mb-6 font-black">行动指南 / ACTION</h2>
          <p className="text-sm leading-relaxed text-zinc-600 font-medium italic border-l-4 border-sky-500/10 pl-4">
            {data.action_advice}
          </p>
        </div>

        <div className="mt-auto">
          <div className="p-6 bg-zinc-900 rounded-[2.5rem] shadow-2xl shadow-zinc-400 space-y-6">
            <h2 className="text-[9px] uppercase tracking-[0.3em] text-white/40 mb-1 text-center font-black">模拟演练 / SHADOW</h2>
            <div className="space-y-4">
              <div>
                <div className="text-[9px] font-black text-zinc-500 mb-1 uppercase tracking-widest">PROBABLE REPLY</div>
                <div className="p-4 bg-white/5 rounded-2xl text-xs italic font-medium text-zinc-400">"{data.shadow_practice.predicted_reply}"</div>
              </div>
              <div>
                <div className="text-[9px] font-black text-sky-400 mb-1 uppercase tracking-widest">BEST RESPONSE</div>
                <div className="p-4 bg-sky-500 rounded-2xl text-xs font-bold text-white shadow-xl shadow-sky-900/20">"{data.shadow_practice.best_response}"</div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onReset}
          className="group w-full py-6 text-sm uppercase tracking-[0.2em] font-black text-zinc-900 transition-all bg-white border border-zinc-200 rounded-[2.5rem] hover:bg-zinc-50 hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-zinc-200/50 flex items-center justify-center gap-3"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="group-hover:tracking-[0.25em] transition-all">返回翻译 / RETURN</span>
        </button>
      </div>
    </motion.div>
  );
}
