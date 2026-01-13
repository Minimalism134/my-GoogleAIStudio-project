
import React from 'react';
import { ViewType } from '../types';
import { MOCK_STATS, TRAINING_MODES, WEAK_POINTS } from '../constants';

interface HomeViewProps {
  onNavigate: (view: ViewType) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-24">
      {/* TopAppBar */}
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-50">
        <div className="flex size-12 shrink-0 items-center">
          <div className="bg-primary/10 flex items-center justify-center rounded-full size-10">
            <span className="material-symbols-outlined text-primary">fitness_center</span>
          </div>
        </div>
        <h2 className="text-[#111318] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 ml-2">Math Gym 智能训练场</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex items-center justify-center rounded-lg h-12 bg-transparent text-[#111318] dark:text-white">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 py-2">
        <h3 className="text-[#111318] dark:text-white text-sm font-medium opacity-60 mb-3">今日概览</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { label: '今日用时', value: MOCK_STATS.todayTime },
            { label: '掌握考点', value: `${MOCK_STATS.knowledgePoints}个` },
            { label: '连续达标', value: `${MOCK_STATS.streak}天` }
          ].map((stat, i) => (
            <div key={i} className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-xl p-4 bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-[#111318] dark:text-gray-400 text-xs font-medium leading-normal">{stat.label}</p>
              <p className="text-primary tracking-light text-xl font-bold leading-tight">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main CTA */}
      <div className="flex px-4 py-6">
        <button
          onClick={() => onNavigate(ViewType.PROBLEM_SOLVING)}
          className="flex min-w-[84px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-16 px-5 flex-1 bg-primary text-white gap-3 text-lg font-bold shadow-lg shadow-primary/30 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">play_circle</span>
          <span className="truncate">开始今日智能训练</span>
        </button>
      </div>

      {/* Training Modes */}
      <div className="px-4 pt-2">
        <h3 className="text-[#111318] dark:text-white text-lg font-bold">训练模式</h3>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4">
        {TRAINING_MODES.map((mode, i) => (
          <div
            key={i}
            onClick={() => mode.title === 'PK竞技场' ? onNavigate(ViewType.PK_ARENA) : onNavigate(ViewType.KNOWLEDGE_DETAIL)}
            className="relative bg-cover bg-center flex flex-col gap-3 rounded-xl justify-end p-4 aspect-square overflow-hidden group cursor-pointer"
            style={{ backgroundImage: `linear-gradient(0deg, rgba(19, 91, 236, 0.8) 0%, rgba(0, 0, 0, 0) 100%), url("${mode.img}")` }}
          >
            <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md rounded-full p-1.5">
              <span className="material-symbols-outlined text-white text-sm">{mode.icon}</span>
            </div>
            <p className="text-white text-base font-bold leading-tight">{mode.title}</p>
            <p className="text-white/70 text-[10px] -mt-2">{mode.desc}</p>
          </div>
        ))}
      </div>

      {/* Weak Points */}
      <div className="px-4 py-4">
        <h3 className="text-[#111318] dark:text-white text-lg font-bold mb-3">薄弱点突击</h3>
        <div className="space-y-3">
          {WEAK_POINTS.map((wp, i) => (
            <div key={i} className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className={`bg-${wp.color}-100 dark:bg-${wp.color}-900/30 p-2 rounded-lg`}>
                  <span className={`material-symbols-outlined text-${wp.color}-500`}>{wp.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-bold">{wp.name}</p>
                  <p className="text-xs text-gray-400">掌握率: {wp.mastery}%</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate(ViewType.KNOWLEDGE_DETAIL)}
                className="bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full"
              >
                去强化
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeView;
