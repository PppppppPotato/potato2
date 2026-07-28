import React from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  Users,
  MessageSquare,
  Bot,
  Settings,
  Sparkles,
  BookOpenCheck,
  ChevronRight,
} from 'lucide-react';
import { TabType, DDayItem } from '../types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  ddays: DDayItem[];
  urgentTodoCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  ddays,
  urgentTodoCount,
}) => {
  const navItems = [
    { id: 'dashboard' as TabType, label: '대시보드', icon: LayoutDashboard },
    { id: 'timetable' as TabType, label: '시간표 / 일과', icon: CalendarDays },
    {
      id: 'todo' as TabType,
      label: '업무 To-Do',
      icon: CheckSquare,
      badge: urgentTodoCount > 0 ? urgentTodoCount : undefined,
    },
    { id: 'contacts' as TabType, label: '연락처 관리', icon: Users },
    { id: 'counseling' as TabType, label: '학생 상담일지', icon: MessageSquare },
    {
      id: 'ai-assistant' as TabType,
      label: 'Gemini AI 도우미',
      icon: Bot,
      isAi: true,
    },
  ];

  // Get nearest D-Day
  const getNearestDDay = () => {
    if (!ddays || ddays.length === 0) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sorted = [...ddays]
      .map((d) => {
        const target = new Date(d.targetDate);
        target.setHours(0, 0, 0, 0);
        const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 3600 * 24));
        return { ...d, diffDays };
      })
      .filter((d) => d.diffDays >= 0)
      .sort((a, b) => a.diffDays - b.diffDays);

    return sorted[0] || null;
  };

  const nearestDDay = getNearestDDay();

  return (
    <aside id="sidebar" className="w-64 bg-[#050506] text-slate-300 flex flex-col shrink-0 border-r border-white/5 select-none">
      {/* Upper Header */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
          <BookOpenCheck className="w-4 h-4 text-amber-400" />
          <span>교사 전용 스마트 수첩</span>
        </div>
        <div className="text-sm font-medium text-white tracking-tight">
          선생님의 스마트한 교무 업무
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          if (item.isAi) {
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl font-medium text-xs transition-all mt-4 border ${
                  isActive
                    ? 'bg-amber-200 text-black border-amber-300 shadow-md font-bold'
                    : 'bg-amber-500/10 text-amber-200 border-amber-400/20 hover:bg-amber-500/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-black/10 text-black' : 'bg-amber-400/20 text-amber-300'}`}>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-sm">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-white/10 text-white shadow-xs border-l-4 border-amber-400 pl-3'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-amber-300' : 'text-slate-400'
                  }`}
                />
                <span className="text-sm">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* D-Day Highlight Card */}
      {nearestDDay && (
        <div className="p-3 mx-3 mb-2 bg-[#121214] border border-white/10 rounded-xl text-xs">
          <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1">
            <span>다가오는 주요 일정</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-200 text-[10px] font-bold border border-amber-400/30">
              D-{nearestDDay.diffDays === 0 ? 'DAY' : nearestDDay.diffDays}
            </span>
          </div>
          <div className="font-semibold text-white text-sm truncate">
            {nearestDDay.title}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {nearestDDay.targetDate} ({nearestDDay.category})
          </div>
        </div>
      )}

      {/* Footer Settings */}
      <div className="p-3 border-t border-white/5">
        <button
          id="nav-settings"
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'settings'
              ? 'bg-white/10 text-white border-l-4 border-amber-400 pl-3'
              : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
          }`}
        >
          <Settings
            className={`w-4 h-4 ${
              activeTab === 'settings' ? 'text-amber-300' : 'text-slate-400'
            }`}
          />
          <span className="text-sm">설정 및 백업</span>
        </button>
      </div>
    </aside>
  );
};
