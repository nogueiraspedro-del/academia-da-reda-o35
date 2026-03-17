'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  FileText, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight,
  Flame,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'new-essay', label: 'Nova Redação', icon: PenTool },
    { id: 'my-essays', label: 'Minhas Redações', icon: FileText },
    { id: 'progress', label: 'Progresso', icon: TrendingUp },
  ];

  return (
    <aside 
      className={cn(
        "fixed left-0 top-16 bottom-0 bg-white border-r border-gray-100 transition-all duration-300 z-40",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex flex-col h-full py-4">
        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center px-3 py-2.5 rounded-lg transition-colors group",
                activeTab === item.id 
                  ? "bg-indigo-50 text-indigo-600" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", activeTab === item.id ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600")} />
              {!isCollapsed && <span className="ml-3 font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mx-3 p-2 rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-600 flex items-center justify-center"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </aside>
  );
}

export function Topbar({ userGrade, streak }: { userGrade: number, streak: number }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
          <span className="text-white font-bold text-xs">AR</span>
        </div>
        <h1 className="text-lg font-bold tracking-tight text-gray-900">
          ACADEMIA DA <span className="text-indigo-600">REDAÇÃO</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-600 rounded-full border border-orange-100">
          <Flame className="w-4 h-4 fill-orange-600" />
          <span className="text-sm font-bold">{streak} dias</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Nota Média</p>
            <p className="text-sm font-bold text-gray-900">{userGrade}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
}
