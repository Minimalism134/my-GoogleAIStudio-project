
import React from 'react';
import { ViewType } from '../types';
import { MOCK_STATS } from '../constants';

interface ProfileViewProps {
  onNavigate: (view: ViewType) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-24">
      <div className="p-4 flex justify-between items-center">
        <button className="bg-gray-100 p-2 rounded-full"><span className="material-symbols-outlined">settings</span></button>
        <h2 className="font-bold">个人中心</h2>
        <button className="p-2"><span className="material-symbols-outlined">share</span></button>
      </div>

      <div className="px-4 py-6 bg-white border-b">
        <div className="flex items-center gap-4">
           <div className="size-20 rounded-full border-4 border-primary/20 overflow-hidden bg-gray-200">
             <img src="https://picsum.photos/100/100?random=2" className="w-full h-full object-cover" alt="avatar" />
           </div>
           <div className="flex-1">
             <h1 className="text-xl font-bold">数学小霸王</h1>
             <p className="text-sm text-gray-400 mt-1">初二 · 实验中学</p>
             <div className="mt-2 flex items-center gap-2">
               <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden">
                 <div className="bg-primary h-full" style={{ width: '72%' }}></div>
               </div>
               <span className="text-[10px] font-bold text-primary">720/1000 EXP</span>
             </div>
           </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="text-center">
            <p className="text-xs text-gray-400">总训练</p>
            <p className="text-lg font-bold">128次</p>
          </div>
          <div className="text-center border-x">
            <p className="text-xs text-gray-400">解决题目</p>
            <p className="text-lg font-bold">{MOCK_STATS.totalSolved}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">全国排名</p>
            <p className="text-lg font-bold">{MOCK_STATS.rank}</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <h3 className="font-bold mb-4">成就勋章</h3>
        <div className="grid grid-cols-4 gap-3">
          {['7天连胜', '速算达人', '克星', '冠军'].map((m, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="w-full aspect-square rounded-2xl bg-orange-50 flex items-center justify-center border border-orange-100">
                <span className="material-symbols-outlined text-orange-500 text-3xl">workspace_premium</span>
              </div>
              <span className="text-[10px] font-bold text-center">{m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
