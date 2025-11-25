import React from 'react';
import { UserRole, ToolType, ToolCardData, Article, Partner } from '../types';
import { 
  User, 
  Activity, 
  BrainCircuit, 
  Calendar, 
  Utensils, 
  BarChart3, 
  ChevronRight,
  Menu
} from 'lucide-react';

// Mock Data
const TOOLS: ToolCardData[] = [
  {
    id: '1',
    type: ToolType.PROFILE,
    title: 'Profil Igrača',
    description: 'NK Junior, Vezni',
    imageUrl: 'https://picsum.photos/400/400?random=1'
  },
  {
    id: '2',
    type: ToolType.TRAINER,
    title: 'Osobni Trener',
    description: 'AI planovi treninga',
    imageUrl: 'https://picsum.photos/400/400?random=2'
  },
  {
    id: '3',
    type: ToolType.MENTAL,
    title: 'Mentalna Podrška',
    description: 'Mindfulness & Fokus',
    imageUrl: 'https://picsum.photos/400/400?random=3'
  },
  {
    id: '4',
    type: ToolType.PLANNER,
    title: 'Planer',
    description: 'Tjedni raspored',
    imageUrl: 'https://picsum.photos/400/400?random=4'
  },
  {
    id: '5',
    type: ToolType.NUTRITION,
    title: 'Nutricionist',
    description: 'Plan prehrane',
    imageUrl: 'https://picsum.photos/400/400?random=5'
  },
  {
    id: '6',
    type: ToolType.STATS,
    title: 'Statistika',
    description: 'Napredak i brojke',
    imageUrl: 'https://picsum.photos/400/400?random=6'
  }
];

const ARTICLES: Article[] = [
  { id: '1', title: 'Važnost oporavka nakon utakmice', category: 'Zdravlje', imageUrl: 'https://picsum.photos/600/300?random=10', tags: ['Oporavak'] },
  { id: '2', title: 'Taktika modernog nogometa', category: 'Edukacija', imageUrl: 'https://picsum.photos/600/300?random=11', tags: ['Taktika'] },
  { id: '3', title: 'Fair Play na terenu', category: 'Vrijednosti', imageUrl: 'https://picsum.photos/600/300?random=12', tags: ['Fair Play'] },
];

const PARTNER: Partner = {
  id: 'p1',
  name: 'SportShop Pro',
  description: 'Najbolja oprema za mlade talente. -20% popusta za članove.',
  imageUrl: 'https://picsum.photos/800/400?random=20',
  cta: 'Pogledaj ponudu'
};

interface DashboardProps {
  userRole: UserRole;
  onToolSelect: (tool: ToolCardData) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ userRole, onToolSelect }) => {
  return (
    <div className="pb-24 animate-fade-in relative">
      {/* Top Bar with Logo */}
      <div className="flex justify-between items-center px-4 py-4 sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-white/5 mb-6">
        <div className="flex items-center gap-2">
           {/* SVG Logo Placeholder */}
           <div className="w-8 h-8 bg-gradient-to-tr from-green-400 to-blue-500 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-lg shadow-blue-500/20">
             JP
           </div>
           <span className="font-bold text-xl tracking-tight text-white">JuniorPro</span>
        </div>
        <button className="p-2 text-gray-300 hover:text-white transition-colors">
          <Menu size={24} />
        </button>
      </div>

      {/* Swipeable Tools Section */}
      <div className="mb-8">
        <div className="px-4 mb-4">
           <h2 className="text-lg font-bold text-white">Tvoja igra. Tvoj fokus.</h2>
        </div>
        
        <div className="pl-4">
          <div className="flex overflow-x-auto gap-4 pb-4 pr-4 no-scrollbar snap-x snap-mandatory">
            {TOOLS.map((tool) => (
              <div 
                key={tool.id} 
                onClick={() => onToolSelect(tool)}
                className="snap-center shrink-0 w-72 h-40 rounded-2xl relative overflow-hidden cursor-pointer group border border-white/10 shadow-lg transition-transform active:scale-95"
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                  <img src={tool.imageUrl} alt={tool.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
                </div>

                {/* Content Layout */}
                <div className="absolute inset-0 flex items-center justify-between p-5">
                  {/* Icon/Illustration Left (Logic depends on card type) */}
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 shadow-inner">
                      {tool.type === ToolType.PROFILE && <User className="text-white" />}
                      {tool.type === ToolType.TRAINER && <Activity className="text-green-400" />}
                      {tool.type === ToolType.MENTAL && <BrainCircuit className="text-purple-400" />}
                      {tool.type === ToolType.PLANNER && <Calendar className="text-blue-400" />}
                      {tool.type === ToolType.NUTRITION && <Utensils className="text-orange-400" />}
                      {tool.type === ToolType.STATS && <BarChart3 className="text-pink-400" />}
                  </div>

                  {/* Text Right Justified */}
                  <div className="text-right max-w-[60%]">
                    <h3 className="text-lg font-bold text-white leading-tight">{tool.title}</h3>
                    <p className="text-xs text-gray-300 mt-1">{tool.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Content: Articles */}
      <div className="mb-8 px-4">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-lg font-bold text-white">Edukacija & Vijesti</h2>
          <button className="text-xs text-blue-400 flex items-center hover:text-blue-300 transition-colors">Vidi sve <ChevronRight size={12} /></button>
        </div>
        
        <div className="flex flex-col gap-4">
          {ARTICLES.map((article) => (
            <div key={article.id} className="bg-slate-800/50 rounded-xl overflow-hidden border border-white/5 flex h-28 hover:bg-slate-800 transition-colors cursor-pointer">
              <div className="w-1/3 relative">
                 <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
              </div>
              <div className="w-2/3 p-3 flex flex-col justify-center">
                 <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider mb-1">{article.category}</span>
                 <h4 className="font-bold text-sm text-gray-100 mb-2 leading-snug line-clamp-2">{article.title}</h4>
                 <div className="flex gap-2">
                    {article.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-white/10 rounded-md text-[10px] text-gray-400">{tag}</span>
                    ))}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partner/Ad Section (Fixed Grid, 1 Column) */}
      <div className="mb-8 px-4">
         <h2 className="text-lg font-bold text-white mb-4">Partneri Kluba</h2>
         <div className="bg-gradient-to-br from-indigo-900/50 to-slate-900 rounded-2xl border border-indigo-500/20 p-1 relative overflow-hidden group">
            <div className="relative z-10 p-5">
                <span className="bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded mb-2 inline-block shadow-lg shadow-indigo-500/30">PREMIUM</span>
                <h3 className="text-xl font-bold text-white mb-2">{PARTNER.name}</h3>
                <p className="text-sm text-gray-300 mb-4 max-w-[80%]">{PARTNER.description}</p>
                <button className="w-full py-3 bg-white text-indigo-900 font-bold rounded-xl text-sm hover:bg-gray-100 transition-colors shadow-lg">
                    {PARTNER.cta}
                </button>
            </div>
            <img src={PARTNER.imageUrl} className="absolute top-0 right-0 w-2/3 h-full object-cover opacity-20 mix-blend-overlay mask-image-linear-gradient transition-transform duration-700 group-hover:scale-110" alt="Partner" />
         </div>
      </div>
    </div>
  );
};