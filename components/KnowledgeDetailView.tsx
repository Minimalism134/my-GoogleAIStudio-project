
import React from 'react';
import { ViewType } from '../types';

interface KnowledgeDetailViewProps {
  onNavigate: (view: ViewType) => void;
  topic: string;
}

const KnowledgeDetailView: React.FC<KnowledgeDetailViewProps> = ({ onNavigate, topic }) => {
  return (
    <div className="flex flex-col pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-50 border-b">
        <button onClick={() => onNavigate(ViewType.HOME)} className="size-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">{topic}</h2>
        <button className="size-10 flex items-center justify-center"><span className="material-symbols-outlined">star</span></button>
      </div>

      <div className="p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border p-4 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/10 p-2 rounded-lg"><span className="material-symbols-outlined text-primary">menu_book</span></div>
            <span className="font-bold text-sm">核心概念回顾</span>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
             <p className="text-xs font-bold text-primary mb-2">定理定义</p>
             <p className="text-sm leading-relaxed">直角三角形两条直角边 a, b 的平方和等于斜边 c 的平方。</p>
             <div className="mt-3 flex justify-center py-2 bg-white rounded-lg border border-primary/20">
               <span className="math-serif text-xl font-bold text-primary">a² + b² = c²</span>
             </div>
          </div>
        </div>

        <h3 className="font-bold mb-4">精选题库</h3>
        <div className="space-y-3">
          {[
            { title: '勾股定理基础运算', difficulty: '简单', level: '1024' },
            { title: '矩形对角线求解', difficulty: '中等', level: '1055' }
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-green-100 text-green-600 text-[10px] font-bold rounded">{item.difficulty}</span>
                  <span className="text-[10px] text-gray-400"># {item.level}</span>
                </div>
                <span className="material-symbols-outlined text-gray-300">radio_button_unchecked</span>
              </div>
              <p className="text-sm font-medium mb-4">{item.title}</p>
              <button onClick={() => onNavigate(ViewType.PROBLEM_SOLVING)} className="w-full bg-primary/10 text-primary py-2 rounded-lg text-xs font-bold">开始挑战</button>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 w-full max-w-[480px] px-4 pb-6 pt-4 bg-white/90 backdrop-blur-sm">
        <button onClick={() => onNavigate(ViewType.PROBLEM_SOLVING)} className="w-full bg-primary text-white h-14 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg">
          <span className="material-symbols-outlined">edit_square</span>
          <span>开始专项训练</span>
        </button>
      </div>
    </div>
  );
};

export default KnowledgeDetailView;
