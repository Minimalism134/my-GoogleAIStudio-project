
import React from 'react';
import { ViewType } from '../types';

interface ResultsViewProps {
  onNavigate: (view: ViewType) => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-24 min-h-screen">
      <div className="p-4 flex justify-between items-center bg-white border-b">
        <button onClick={() => onNavigate(ViewType.HOME)}><span className="material-symbols-outlined">close</span></button>
        <h2 className="text-lg font-bold">训练结算</h2>
        <span className="material-symbols-outlined text-primary">share</span>
      </div>

      <div className="flex flex-col items-center py-8 bg-white mb-4">
        <div className="relative size-48 flex items-center justify-center">
           <svg className="absolute size-full -rotate-90">
             <circle className="text-gray-100" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12" />
             <circle className="text-primary" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset="82.93" strokeLinecap="round" strokeWidth="12" />
           </svg>
           <div className="flex flex-col items-center">
             <span className="text-5xl font-bold text-primary">85</span>
             <span className="text-sm opacity-60">综合评分</span>
           </div>
        </div>
        <p className="mt-6 text-xl font-bold">太棒了！继续保持</p>
        <p className="text-sm opacity-60">你已经击败了全国 88% 的同学</p>
      </div>

      <div className="px-4 grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white p-4 rounded-2xl flex flex-col items-center shadow-sm">
          <span className="text-xs opacity-60 mb-1">正确率</span>
          <span className="text-xl font-bold text-green-500">92%</span>
        </div>
        <div className="bg-white p-4 rounded-2xl flex flex-col items-center shadow-sm">
          <span className="text-xs opacity-60 mb-1">总用时</span>
          <span className="text-xl font-bold">12:45</span>
        </div>
        <div className="bg-white p-4 rounded-2xl flex flex-col items-center shadow-sm">
          <span className="text-xs opacity-60 mb-1">速度击败</span>
          <span className="text-xl font-bold text-primary">76%</span>
        </div>
      </div>

      <div className="fixed bottom-0 w-full max-w-[480px] p-4 bg-white/80 backdrop-blur-sm flex gap-3">
        <button onClick={() => onNavigate(ViewType.PROBLEM_SOLVING)} className="flex-1 border-2 border-primary text-primary h-14 rounded-2xl font-bold">再练一组</button>
        <button onClick={() => onNavigate(ViewType.HOME)} className="flex-1 bg-primary text-white h-14 rounded-2xl font-bold shadow-lg">返回首页</button>
      </div>
    </div>
  );
};

export default ResultsView;
