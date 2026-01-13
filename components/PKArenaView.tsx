
import React, { useState, useEffect } from 'react';
import { ViewType } from '../types';

interface PKArenaViewProps {
  onNavigate: (view: ViewType) => void;
}

const PKArenaView: React.FC<PKArenaViewProps> = ({ onNavigate }) => {
  const [matching, setMatching] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Simulate found match
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      <div className="flex items-center p-4 z-50">
        <button onClick={() => onNavigate(ViewType.HOME)} className="size-10 flex items-center justify-center rounded-full bg-white shadow">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">PK 竞技场</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 relative flex flex-col items-center justify-center px-6">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="animate-pulse-custom absolute rounded-full border border-primary/30 w-32 h-32"></div>
          <div className="bg-[#ff4757] text-white font-black text-2xl italic px-4 py-1 rounded-sm rotate-[-12deg] shadow-xl z-20">VS</div>
        </div>

        <div className="w-full flex justify-between items-center z-20">
          <div className="flex flex-col items-center gap-4">
            <div className="size-24 rounded-full border-4 border-primary p-1 bg-white overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/100/100?random=1" className="w-full h-full object-cover rounded-full" alt="me" />
            </div>
            <div className="text-center">
              <p className="font-bold text-sm">数学小霸王</p>
              <p className="text-[10px] text-gray-500">胜率: 68%</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="size-24 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
              <span className="material-symbols-outlined text-gray-300 text-4xl animate-pulse">person_search</span>
            </div>
            <div className="text-center">
              <p className="font-bold text-sm text-gray-400">寻找对手中...</p>
              <p className="text-[10px] text-primary font-bold">预计 3s</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-t-3xl border-t space-y-3">
        <div className="flex gap-4">
          <button onClick={() => onNavigate(ViewType.HOME)} className="flex-1 h-14 bg-gray-100 rounded-xl font-bold">取消</button>
          <button className="flex-[2] h-14 bg-primary text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">bolt</span> 快速开始
          </button>
        </div>
      </div>
    </div>
  );
};

export default PKArenaView;
