import React, { useState } from 'react';
import { ToolCardData, ToolType } from '../types';
import { ArrowLeft, Activity, BrainCircuit, Calendar, Utensils, User, Share2, BarChart3 } from 'lucide-react';
import { generateTrainingPlan } from '../services/geminiService';

interface ToolViewProps {
  tool: ToolCardData;
  onBack: () => void;
}

export const ToolView: React.FC<ToolViewProps> = ({ tool, onBack }) => {
  const [aiPlan, setAiPlan] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleGeneratePlan = async () => {
    setLoadingAi(true);
    // In a real app, we would get these values from the user's profile
    const plan = await generateTrainingPlan(14, 'Vezni', 'Agilnost i Dodavanje');
    setAiPlan(plan);
    setLoadingAi(false);
  };

  const renderContent = () => {
    switch (tool.type) {
      case ToolType.TRAINER:
        return (
          <div className="space-y-6 animate-slide-up">
             {/* AI Trainer specific UI */}
             <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5">
                <h3 className="text-xl font-bold text-white mb-2">Generiraj Trening</h3>
                <p className="text-gray-400 text-sm mb-6">
                  AI analizira tvoje prethodne utakmice, fizičko stanje i ciljeve kako bi kreirao savršen plan treninga za danas.
                </p>
                <button 
                  onClick={handleGeneratePlan}
                  disabled={loadingAi}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-bold text-white shadow-lg shadow-green-900/20 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loadingAi ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generiranje...
                    </>
                  ) : (
                    <>
                      <Activity size={20} />
                      Generiraj Novi Plan
                    </>
                  )}
                </button>
             </div>

             {aiPlan && (
               <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 animate-fade-in">
                  <h4 className="text-green-400 font-bold mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
                    <Activity size={18} /> Preporuka Treninga
                  </h4>
                  <div className="prose prose-invert prose-sm max-w-none">
                     <div className="whitespace-pre-wrap text-gray-300 leading-relaxed">{aiPlan}</div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button className="text-sm text-blue-400 font-semibold hover:text-blue-300 transition-colors">
                      Spremi u Planer
                    </button>
                  </div>
               </div>
             )}
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6 animate-fade-in">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 ring-1 ring-white/10">
               {tool.type === ToolType.PROFILE && <User size={40} className="text-gray-400" />}
               {tool.type === ToolType.MENTAL && <BrainCircuit size={40} className="text-purple-400" />}
               {tool.type === ToolType.PLANNER && <Calendar size={40} className="text-blue-400" />}
               {tool.type === ToolType.NUTRITION && <Utensils size={40} className="text-orange-400" />}
               {tool.type === ToolType.STATS && <BarChart3 size={40} className="text-pink-400" />}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Uskoro dostupno</h3>
            <p className="text-gray-400 max-w-xs mx-auto">
              Modul <span className="text-white font-semibold">{tool.title}</span> je trenutno u razvoju i bit će dostupan u sljedećoj verziji aplikacije.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 animate-fade-in relative z-50 flex flex-col">
       {/* Header */}
       <div className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-white/5 px-4 py-4 flex items-center justify-between shadow-lg">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-300 hover:text-white rounded-full hover:bg-white/5 transition-colors">
             <ArrowLeft size={24} />
          </button>
          <span className="font-bold text-lg text-white truncate px-2">{tool.title}</span>
          <button className="p-2 text-gray-300 hover:text-white transition-colors">
             <Share2 size={20} />
          </button>
       </div>

       {/* Hero Image for Tool */}
       <div className="h-48 w-full relative shrink-0">
          <img src={tool.imageUrl} alt={tool.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-900/60 to-slate-950" />
          <div className="absolute bottom-6 left-4 right-4">
             <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-white/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white">
                    {tool.type === ToolType.TRAINER ? 'AI Powered' : 'Premium'}
                </span>
             </div>
             <p className="text-gray-200 text-sm font-medium">{tool.description}</p>
          </div>
       </div>

       {/* Content */}
       <div className="flex-1 p-4 pb-24 bg-slate-950">
          {renderContent()}
       </div>
    </div>
  );
};