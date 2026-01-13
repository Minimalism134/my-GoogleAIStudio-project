
import React from 'react';
import { ViewType } from '../types';

interface ArchiveViewProps {
  onNavigate: (view: ViewType) => void;
}

const ArchiveView: React.FC<ArchiveViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-24">
       <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-md p-4">
         <h2 className="text-lg font-bold text-center">题库档案馆</h2>
         <div className="mt-4 px-4">
           <div className="flex items-center bg-white rounded-xl h-10 shadow-sm px-4">
             <span className="material-symbols-outlined text-gray-400">search</span>
             <input className="border-none focus:ring-0 text-sm flex-1" placeholder="搜索知识点、公式或题目 ID" />
           </div>
         </div>
       </header>

       <main className="p-4 grid grid-cols-2 gap-4">
         {[
           { name: '一元一次方程', mastery: 85, icon: 'functions', color: 'primary' },
           { name: '几何图形初步', mastery: 40, icon: 'change_history', color: 'orange-400' },
           { name: '有理数计算', mastery: 100, icon: 'calculate', color: 'green-500' },
           { name: '整式的加减', mastery: 92, icon: 'grid_4x4', color: 'primary' }
         ].map((skill, i) => (
           <div 
            key={i} 
            onClick={() => onNavigate(ViewType.KNOWLEDGE_DETAIL, skill.name)}
            className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border flex flex-col items-center text-center cursor-pointer"
           >
             <div className="relative flex items-center justify-center mb-3">
               <svg className="w-16 h-16">
                 <circle className="text-gray-100" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4" />
                 <circle className={`text-${skill.color} progress-ring-circle`} cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175.9" strokeDashoffset={175.9 * (1 - skill.mastery/100)} strokeLinecap="round" strokeWidth="4" />
               </svg>
               <span className={`absolute material-symbols-outlined text-${skill.color} text-2xl`}>{skill.icon}</span>
             </div>
             <h3 className="text-sm font-bold mb-1">{skill.name}</h3>
             <p className={`text-${skill.color} text-xs font-bold`}>{skill.mastery}% 掌握度</p>
           </div>
         ))}
       </main>
    </div>
  );
};

export default ArchiveView;
