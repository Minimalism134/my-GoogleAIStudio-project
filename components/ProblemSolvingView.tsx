
import React, { useState, useEffect, useRef } from 'react';
import { ViewType } from '../types';
import { getMathExplanation } from '../geminiService';

interface ProblemSolvingViewProps {
  onNavigate: (view: ViewType) => void;
}

const ProblemSolvingView: React.FC<ProblemSolvingViewProps> = ({ onNavigate }) => {
  const [timer, setTimer] = useState(0);
  const [answer, setAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [steps, setSteps] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDraft, setShowDraft] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    if (!answer) return;
    setLoading(true);
    const explanation = await getMathExplanation("2x² - 8x + 6 = 0, 求 x 的值", answer);
    setLoading(false);
    
    if (explanation) {
      setIsCorrect(explanation.isCorrect);
      setSteps(explanation.steps);
      setShowFeedback(true);
    }
  };

  const handleKeyClick = (val: string) => {
    if (val === 'backspace') setAnswer(prev => prev.slice(0, -1));
    else setAnswer(prev => prev + val);
  };

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white dark:bg-[#1a2130] border-b border-[#dbdfe6] dark:border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span onClick={() => onNavigate(ViewType.HOME)} className="material-symbols-outlined text-[#111318] dark:text-white cursor-pointer">arrow_back_ios</span>
          <h1 className="text-lg font-bold leading-tight">初中代数专项</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-[#616f89] dark:text-gray-400">
            <span className="material-symbols-outlined text-sm">schedule</span>
            <span className="text-sm font-bold">{formatTime(timer)}</span>
          </div>
          <span className="material-symbols-outlined text-[#111318] dark:text-white">more_horiz</span>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white dark:bg-[#1a2130] px-4 py-3">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-medium">当前进度</p>
          <p className="text-sm font-bold text-primary">7 / 10</p>
        </div>
        <div className="w-full bg-[#dbdfe6] dark:bg-gray-700 h-2 rounded-full overflow-hidden">
          <div className="bg-primary h-full transition-all duration-300" style={{ width: '70%' }}></div>
        </div>
      </div>

      {/* Problem Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        <section className="bg-white dark:bg-[#1a2130] rounded-xl p-6 shadow-sm border border-[#dbdfe6]/50 dark:border-gray-700">
          <div className="flex items-start justify-between mb-4">
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">一元二次方程</span>
            <button onClick={() => setShowDraft(true)} className="flex items-center gap-1 text-primary text-xs font-bold">
               <span className="material-symbols-outlined text-sm">edit_note</span> 草稿纸
            </button>
          </div>
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold mb-6">已知方程，求 <span className="math-serif">x</span> 的值：</h2>
            <div className="bg-background-light dark:bg-background-dark/50 p-6 rounded-lg mb-6 inline-block w-full">
              <p className="text-3xl math-serif">2x² - 8x + 6 = 0</p>
            </div>
          </div>

          <div className="max-w-xs mx-auto">
            <div className="relative">
              <input 
                className="w-full h-14 bg-white dark:bg-[#1a2130] border-2 border-primary rounded-xl text-center text-xl font-bold outline-none" 
                value={answer}
                readOnly
                placeholder="x = ?"
              />
              {isCorrect !== null && (
                <div className={`absolute right-3 top-1/2 -translate-y-1/2 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                  <span className="material-symbols-outlined font-bold text-3xl">
                    {isCorrect ? 'check_circle' : 'cancel'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {showFeedback && (
          <div className={`rounded-xl p-4 flex flex-col gap-3 border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
             <div className="flex items-center gap-2">
               <div className={`${isCorrect ? 'bg-green-500' : 'bg-red-500'} text-white p-1 rounded-full flex items-center justify-center`}>
                 <span className="material-symbols-outlined text-sm">{isCorrect ? 'done' : 'close'}</span>
               </div>
               <p className={`${isCorrect ? 'text-green-800' : 'text-red-800'} font-bold`}>
                 {isCorrect ? '回答正确！' : '回答错误，请看解析'}
               </p>
             </div>
             
             <div className="space-y-4 mt-2">
               {steps.map((step, idx) => (
                 <div key={idx} className="flex gap-4">
                   <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold border">{idx + 1}</div>
                   <p className="text-gray-700 text-sm">{step}</p>
                 </div>
               ))}
             </div>
          </div>
        )}

        <div className="h-20"></div>
      </main>

      {/* Custom Keyboard */}
      {!showFeedback && (
        <div className="bg-gray-200 dark:bg-gray-900 p-1.5 shrink-0 select-none pb-8 z-20">
          <div className="grid grid-cols-6 gap-1.5 mb-1.5">
            {['x', 'y', '²', '√', 'π', '('].map(k => (
              <button key={k} onClick={() => handleKeyClick(k)} className="h-10 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center shadow font-bold">{k}</button>
            ))}
          </div>
          <div className="flex gap-1.5">
            <div className="flex-[3] grid grid-cols-3 gap-1.5">
              {[7,8,9,4,5,6,1,2,3,'.',0,'-'].map(k => (
                <button key={k} onClick={() => handleKeyClick(k.toString())} className="h-12 bg-white dark:bg-gray-800 rounded-lg text-xl font-bold shadow">{k}</button>
              ))}
            </div>
            <div className="flex-1 flex flex-col gap-1.5">
              <button onClick={() => handleKeyClick('backspace')} className="flex-1 bg-slate-300 dark:bg-gray-700 rounded-lg flex items-center justify-center shadow">
                <span className="material-symbols-outlined">backspace</span>
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={loading}
                className="flex-[2] bg-primary text-white rounded-lg flex flex-col items-center justify-center shadow active:opacity-90 disabled:opacity-50"
              >
                {loading ? <span className="animate-spin material-symbols-outlined">refresh</span> : <>
                  <span className="text-sm font-bold">提交</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </>}
              </button>
            </div>
          </div>
        </div>
      )}

      {showFeedback && (
        <div className="fixed bottom-0 left-0 w-full p-4 bg-white dark:bg-gray-900 border-t flex gap-3 z-50">
           <button onClick={() => onNavigate(ViewType.RESULTS)} className="flex-1 h-14 rounded-xl bg-primary text-white font-bold shadow-lg">下一题</button>
        </div>
      )}

      {/* Scratchpad Overlay */}
      {showDraft && (
        <div className="fixed inset-0 z-[100] flex flex-col pt-12">
          <div className="absolute inset-0 bg-black/5 backdrop-blur-sm" onClick={() => setShowDraft(false)}></div>
          <div className="relative flex-1 bg-white dark:bg-gray-900 shadow-2xl rounded-t-[32px] flex flex-col border-t">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">edit_note</span>
                <h2 className="font-bold">草稿纸</h2>
              </div>
              <button onClick={() => setShowDraft(false)} className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100">
                <span className="material-symbols-outlined">expand_more</span>
              </button>
            </div>
            <div className="flex-1 m-4 rounded-2xl border-2 border-dashed canvas-grid bg-white relative">
              {/* Simple Mock Canvas Path */}
              <svg className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" viewBox="0 0 400 600">
                <path d="M50,100 L150,100 L100,200 Z" fill="none" stroke="#135bec" strokeWidth="3" />
                <text x="160" y="150" fill="#135bec" fontSize="24" className="math-serif">a² + b² = c²</text>
              </svg>
            </div>
            <div className="p-4 flex gap-2">
              <button className="flex-1 py-2 bg-primary text-white rounded-lg font-bold">画笔</button>
              <button className="flex-1 py-2 bg-gray-100 rounded-lg">橡皮</button>
              <button className="flex-1 py-2 bg-gray-100 rounded-lg">清空</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProblemSolvingView;
