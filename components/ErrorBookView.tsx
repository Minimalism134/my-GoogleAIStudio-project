
import React from 'react';
import { ViewType } from '../types';

interface ErrorBookViewProps {
  onNavigate: (view: ViewType) => void;
}

const ErrorBookView: React.FC<ErrorBookViewProps> = ({ onNavigate }) => {
  const errorProblems = [
    { id: '1', title: '勾股定理实际应用', date: '2023-10-24', errorCount: 3, tags: ['几何', '难题'] },
    { id: '2', title: '二元一次方程组解法', date: '2023-10-22', errorCount: 1, tags: ['代数'] },
  ];

  return (
    <div className="flex flex-col pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-50 border-b">
        <button onClick={() => onNavigate(ViewType.HOME)} className="size-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">我的错题本</h2>
        <button className="size-10 flex items-center justify-center"><span className="material-symbols-outlined">filter_list</span></button>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 flex items-center gap-4">
          <div className="bg-primary text-white size-12 rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined">auto_fix_high</span>
          </div>
          <div>
            <p className="text-sm font-bold">AI 智能消灭错题</p>
            <p className="text-[10px] text-gray-500">基于你的记忆曲线，推荐复习 5 道题</p>
          </div>
          <button className="ml-auto bg-primary text-white px-4 py-2 rounded-lg text-xs font-bold">开始</button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {['全部', '最近一周', '高频错题', '几何', '代数'].map((tag, i) => (
            <span key={i} className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium ${i === 0 ? 'bg-primary text-white' : 'bg-white border text-gray-600'}`}>
              {tag}
            </span>
          ))}
        </div>

        <div className="space-y-3">
          {errorProblems.map((prob) => (
            <div key={prob.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border shadow-sm relative overflow-hidden group">
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-2">
                  {prob.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold rounded">{tag}</span>
                  ))}
                </div>
                <span className="text-[10px] text-gray-400">{prob.date}</span>
              </div>
              <p className="text-sm font-bold mb-4">{prob.title}</p>
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-red-500 font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">report_problem</span>
                  错误 {prob.errorCount} 次
                </p>
                <button 
                  onClick={() => onNavigate(ViewType.PROBLEM_SOLVING)}
                  className="bg-primary/10 text-primary py-1.5 px-4 rounded-lg text-xs font-bold active:scale-95 transition-transform"
                >
                  去重做
                </button>
              </div>
              <div className="absolute top-0 right-0 w-1 h-full bg-red-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ErrorBookView;
