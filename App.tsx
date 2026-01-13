
import React, { useState } from 'react';
import { ViewType } from './types';
import HomeView from './components/HomeView';
import ArchiveView from './components/ArchiveView';
import AnalysisView from './components/AnalysisView';
import ProfileView from './components/ProfileView';
import ProblemSolvingView from './components/ProblemSolvingView';
import ResultsView from './components/ResultsView';
import PKArenaView from './components/PKArenaView';
import ErrorBookView from './components/ErrorBookView';
import KnowledgeDetailView from './components/KnowledgeDetailView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.HOME);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const navigateTo = (view: ViewType, topic?: string) => {
    setCurrentView(view);
    if (topic) setSelectedTopic(topic);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewType.HOME:
        return <HomeView onNavigate={navigateTo} />;
      case ViewType.ARCHIVE:
        return <ArchiveView onNavigate={navigateTo} />;
      case ViewType.ANALYSIS:
        return <AnalysisView onNavigate={navigateTo} />;
      case ViewType.PROFILE:
        return <ProfileView onNavigate={navigateTo} />;
      case ViewType.PROBLEM_SOLVING:
        return <ProblemSolvingView onNavigate={navigateTo} />;
      case ViewType.RESULTS:
        return <ResultsView onNavigate={navigateTo} />;
      case ViewType.PK_ARENA:
        return <PKArenaView onNavigate={navigateTo} />;
      case ViewType.ERROR_BOOK:
        return <ErrorBookView onNavigate={navigateTo} />;
      case ViewType.KNOWLEDGE_DETAIL:
        return <KnowledgeDetailView onNavigate={navigateTo} topic={selectedTopic || '勾股定理'} />;
      default:
        return <HomeView onNavigate={navigateTo} />;
    }
  };

  const showBottomNav = [
    ViewType.HOME,
    ViewType.ARCHIVE,
    ViewType.ANALYSIS,
    ViewType.PROFILE,
    ViewType.ERROR_BOOK
  ].includes(currentView);

  return (
    <div className="flex justify-center bg-gray-100 min-h-screen">
      <div className="w-full max-w-[480px] bg-background-light dark:bg-background-dark relative shadow-xl overflow-x-hidden min-h-screen">
        {renderView()}

        {showBottomNav && (
          <nav className="fixed bottom-0 w-full max-w-[480px] bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 flex justify-around items-center h-20 pb-4 px-4 z-[100]">
            <button
              onClick={() => navigateTo(ViewType.HOME)}
              className={`flex flex-col items-center gap-1 ${currentView === ViewType.HOME ? 'text-primary' : 'text-gray-400'}`}
            >
              <span className="material-symbols-outlined">home</span>
              <span className="text-[10px] font-bold">训练场</span>
            </button>
            <button
              onClick={() => navigateTo(ViewType.ANALYSIS)}
              className={`flex flex-col items-center gap-1 ${currentView === ViewType.ANALYSIS ? 'text-primary' : 'text-gray-400'}`}
            >
              <span className="material-symbols-outlined">bar_chart</span>
              <span className="text-[10px] font-bold">统计</span>
            </button>
            <button
              onClick={() => navigateTo(ViewType.ERROR_BOOK)}
              className={`flex flex-col items-center gap-1 ${currentView === ViewType.ERROR_BOOK ? 'text-primary' : 'text-gray-400'}`}
            >
              <span className="material-symbols-outlined">auto_stories</span>
              <span className="text-[10px] font-bold">错题本</span>
            </button>
            <button
              onClick={() => navigateTo(ViewType.ARCHIVE)}
              className={`flex flex-col items-center gap-1 ${currentView === ViewType.ARCHIVE ? 'text-primary' : 'text-gray-400'}`}
            >
              <span className="material-symbols-outlined">menu_book</span>
              <span className="text-[10px] font-bold">题库</span>
            </button>
            <button
              onClick={() => navigateTo(ViewType.PROFILE)}
              className={`flex flex-col items-center gap-1 ${currentView === ViewType.PROFILE ? 'text-primary' : 'text-gray-400'}`}
            >
              <span className="material-symbols-outlined">person</span>
              <span className="text-[10px] font-bold">我的</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
};

export default App;
