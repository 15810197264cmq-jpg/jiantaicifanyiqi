import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { MessageCircle, Info, Heart, Send, Loader2, Upload, X, FileText, Image as ImageIcon } from "lucide-react";

interface InputFormProps {
  onAnalyze: (chat: string | { data: string; mimeType: string }, relationshipType: string, context: string, intuition: string) => Promise<void>;
  isAnalyzing: boolean;
}

export function InputForm({ onAnalyze, isAnalyzing }: InputFormProps) {
  const [chat, setChat] = useState("");
  const [file, setFile] = useState<{ data: string; mimeType: string; fileName: string } | null>(null);
  const [relationshipType, setRelationshipType] = useState("爱情");
  const [context, setContext] = useState("");
  const [intuition, setIntuition] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const relationshipTypes = ["爱情", "友情", "亲情", "职场", "暧昧", "其他"];

  const handleFile = (selectedFile: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const base64 = result.split(",")[1];
      setFile({
        data: base64,
        mimeType: selectedFile.type,
        fileName: selectedFile.name,
      });
      setChat(""); // Clear text if file is uploaded
    };
    reader.readAsDataURL(selectedFile);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          handleFile(blob);
        }
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chat.trim() && !file) return;
    onAnalyze(file ? { data: file.data, mimeType: file.mimeType } : chat, relationshipType, context, intuition);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto space-y-8 py-10"
    >
      <div className="text-center space-y-4 mb-10">
        <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-zinc-900">
          潜台词 <span className="text-sky-500">翻译器</span>
        </h2>
        <p className="text-zinc-500 leading-relaxed font-medium">
          支持粘贴文本、上传截图、粘贴图片。深度解析文字背后的真实意图。
        </p>
      </div>

      <div className="glass-panel p-8 space-y-8">
        {/* Relationship Type Selection */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
            <Heart className="w-4 h-4 text-rose-400" />
            关系类型 / RELATIONSHIP
          </label>
          <div className="flex flex-wrap gap-3">
            {relationshipTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setRelationshipType(type)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all border ${
                  relationshipType === type
                    ? "bg-zinc-900 text-white border-zinc-900 shadow-xl shadow-zinc-200"
                    : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Input / Upload Area */}
        <div className="space-y-3">
          <label className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-sky-400" />
              聊天记录 / CHAT LOGS
            </div>
            <span className="opacity-30 font-mono">STEP_01</span>
          </label>
          
          <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`relative group transition-all duration-300 ${isDragging ? 'scale-[1.01]' : ''}`}
          >
            {file ? (
              <div className="w-full h-56 bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-3xl flex flex-col items-center justify-center p-6 space-y-4">
                <div className="p-4 bg-white rounded-full text-sky-500 shadow-sm border border-zinc-100">
                  {file.mimeType.startsWith('image/') ? <ImageIcon className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
                </div>
                <div className="text-center">
                  <p className="text-sm text-zinc-900 font-bold">{file.fileName}</p>
                  <p className="text-[10px] text-zinc-400 mt-1 uppercase font-black tracking-widest">Image captured</p>
                </div>
                <button 
                  type="button"
                  onClick={() => setFile(null)}
                  className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-zinc-900 transition-colors"
                >
                  <X className="w-3 h-3" /> Remove image
                </button>
              </div>
            ) : (
              <div className="relative">
                <textarea
                  value={chat}
                  onChange={(e) => setChat(e.target.value)}
                  onPaste={handlePaste}
                  placeholder="Paste chat here, or drop a screenshot..."
                  className="w-full h-56 bg-white border border-zinc-200 rounded-3xl p-6 pr-12 text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:border-zinc-400 transition-all resize-none font-medium leading-relaxed shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute right-6 bottom-6 p-3 bg-zinc-900 rounded-2xl text-white hover:scale-105 transition-all shadow-xl shadow-zinc-300"
                  title="Upload screenshot"
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={onFileChange}
              className="hidden" 
              accept="image/*,text/*,application/pdf"
            />
          </div>
        </div>

        {/* Context & Intuition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
              <Info className="w-4 h-4 text-sky-400" />
              情境补充 / CONTEXT
            </label>
            <input
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Describe the situation..."
              className="w-full bg-white border border-zinc-200 rounded-2xl px-6 py-4 text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:border-zinc-400 transition-all font-medium shadow-sm"
            />
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
              <Heart className="w-4 h-4 text-rose-400" />
              直觉直言 / INTUITION
            </label>
            <input
              type="text"
              value={intuition}
              onChange={(e) => setIntuition(e.target.value)}
              placeholder="Your gut feeling..."
              className="w-full bg-white border border-zinc-200 rounded-2xl px-6 py-4 text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:border-zinc-400 transition-all font-medium shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 pt-10">
        <button
          type="submit"
          disabled={isAnalyzing || (!chat.trim() && !file)}
          className="group relative flex items-center justify-center gap-4 px-20 py-6 bg-zinc-900 text-white font-black text-sm uppercase tracking-[0.2em] rounded-full transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-zinc-300 active:scale-95 disabled:opacity-20 disabled:hover:scale-100"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing patterns...
            </>
          ) : (
            <>
              Start analysis
              <Send className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </>
          )}
        </button>
      </div>
    </motion.form>
  );
}
