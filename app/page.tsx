'use client';

import React, { useState } from 'react';
import { Topbar, Sidebar } from '@/components/layout';
import { DashboardView } from '@/components/dashboard-view';
import { EditorView } from '@/components/editor-view';
import { CorrectionView } from '@/components/correction-view';
import { ProgressView } from '@/components/progress-view';
import { cn } from '@/lib/utils';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  
  // Essay state
  const [currentEssay, setCurrentEssay] = useState<{ title: string; content: string } | null>(null);

  const handleEssaySubmit = (title: string, content: string) => {
    setCurrentEssay({ title, content });
    setActiveTab('correction');
    setIsFocusMode(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onNewEssay={() => setActiveTab('new-essay')} />;
      case 'new-essay':
        return <EditorView onSubmit={handleEssaySubmit} onFocusMode={setIsFocusMode} />;
      case 'correction':
        return currentEssay ? (
          <CorrectionView essay={currentEssay} onBack={() => setActiveTab('dashboard')} />
        ) : (
          <DashboardView onNewEssay={() => setActiveTab('new-essay')} />
        );
      case 'progress':
        return <ProgressView />;
      case 'my-essays':
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-gray-400 text-2xl font-bold">?</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900">Nenhuma redação encontrada</h3>
            <p className="text-gray-500 max-w-xs mt-2">Você ainda não enviou nenhuma redação para correção.</p>
          </div>
        );
      default:
        return <DashboardView onNewEssay={() => setActiveTab('new-essay')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {!isFocusMode && (
        <>
          <Topbar userGrade={840} streak={5} />
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            isCollapsed={isCollapsed} 
            setIsCollapsed={setIsCollapsed} 
          />
        </>
      )}

      <main 
        className={cn(
          "transition-all duration-300 min-h-screen",
          isFocusMode ? "pt-0 pl-0" : "pt-24",
          !isFocusMode && (isCollapsed ? "pl-24 pr-8" : "pl-72 pr-8")
        )}
      >
        <div className={cn(
          "mx-auto pb-20",
          isFocusMode ? "max-w-none" : "max-w-7xl"
        )}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
