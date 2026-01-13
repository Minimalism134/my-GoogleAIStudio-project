
import React from 'react';
import { ViewType } from '../types';

interface AnalysisViewProps {
  onNavigate: (view: ViewType) => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-24">
      {/* Top Header */}
      <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-background-dark/90 backdrop-blur-md p-4 pb-2 justify-between border-b">
        <div className="text-[#111318] dark:text-white flex size-12 shrink-0 items-center">
          <span onClick={() => onNavigate(ViewType.HOME)} className="material-symbols-outlined cursor-pointer">arrow_back_ios</span>
        </div>
        <h2 className="text-lg font-bold flex-1 text-center">数据作战室</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="size-12 flex items-center justify-center"><span className="material-symbols-outlined">share</span></button>
        </div>
      </div>

      <main className="px-4">
        {/* Radar Section */}
        <section className="mt-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">五维能力模型</h3>
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">超越 85% 同级学生</div>
            </div>
            <div className="relative w-full aspect-square flex items-center justify-center py-4">
              <svg className="w-full h-full" viewBox="0 0 200 200">
                <polygon className="stroke-gray-200 fill-none" points="100,20 170,60 170,140 100,180 30,140 30,60" />
                <polygon className="stroke-gray-200 fill-none" points="100,52 142,76 142,124 100,148 58,124 58,76" />
                <line x1="100" y1="20" x2="100" y2="100" className="stroke-gray-200" />
                <line x1="170" y1="60" x2="100" y2="100" className="stroke-gray-200" />
                <polygon className="fill-primary/20 stroke-primary stroke-2" points="100,40 156,76 135,120 100,160 50,120 45,70" />
              </svg>
              <div className="absolute top-0 text-[10px] font-bold text-gray-500">运算速度</div>
              <div className="absolute top-1/2 -right-2 text-[10px] font-bold text-gray-500">准确率</div>
              <div className="absolute bottom-0 text-[10px] font-bold text-gray-500">几何能力</div>
            </div>
          </div>
        </section>

        {/* Heatmap Section */}
        <section className="mt-6">
          <h3 className="text-xl font-bold mb-3">练习热力图</h3>
          <div className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border">
             <div className="grid grid-cols-7 gap-1.5">
               {Array.from({ length: 28 }).map((_, i) => (
                 <div key={i} className={`aspect-square rounded-sm ${i % 5 === 0 ? 'bg-primary/20' : i % 3 === 0 ? 'bg-primary/80' : 'bg-gray-100'}`}></div>
               ))}
             </div>
          </div>
        </section>

        {/* Weak Point Rankings */}
        <section className="mt-6">
          <h3 className="text-xl font-bold mb-3">薄弱环节排行榜</h3>
          <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm border">
            <div className="divide-y">
               {[
                 { name: '二元一次方程组', error: '22%', color: 'red' },
                 { name: '勾股定理应用', error: '15%', color: 'orange' }
               ].map((item, i) => (
                 <div key={i} className="p-4 flex items-center justify-between">
                   <div className="flex-1">
                     <p className="text-sm font-bold mb-1">{item.name}</p>
                     <div className="w-full bg-gray-100 h-1.5 rounded-full">
                       <div className={`bg-${item.color}-400 h-full rounded-full`} style={{ width: '70%' }}></div>
                     </div>
                   </div>
                   <div className="ml-4 text-right">
                     <p className="text-xs text-gray-400">错误率</p>
                     <p className={`text-sm font-bold text-${item.color}-500`}>{item.error}</p>
                   </div>
                 </div>
               ))}
            </div>
            <button className="w-full py-3 bg-primary/5 text-primary text-sm font-bold">查看全部 12 个薄弱点</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AnalysisView;
