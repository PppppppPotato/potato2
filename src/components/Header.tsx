import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Clock,
  Sparkles,
  Calendar,
  Bell,
  Search,
  BookOpen,
} from 'lucide-react';
import { TeacherProfile, TimetableGrid } from '../types';

interface HeaderProps {
  profile: TeacherProfile;
  timetable: TimetableGrid;
  onOpenAi: () => void;
  onSearchClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  timetable,
  onOpenAi,
  onSearchClick,
}) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });

  const formattedTime = currentTime.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  // Calculate current period
  const getPeriodInfo = () => {
    const day = currentTime.getDay(); // 0: Sun, 1: Mon, ..., 5: Fri, 6: Sat
    if (day === 0 || day === 6) return '주말 일과 없음 ☕';

    const dayIndex = day - 1; // 0..4
    const totalMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();

    const schedule = [
      { p: 1, start: 9 * 60, end: 9 * 60 + 40, label: '1교시 (09:00~09:40)' },
      { p: 2, start: 9 * 60 + 50, end: 10 * 60 + 30, label: '2교시 (09:50~10:30)' },
      { p: 3, start: 10 * 60 + 40, end: 11 * 60 + 20, label: '3교시 (10:40~11:20)' },
      { p: 4, start: 11 * 60 + 30, end: 12 * 60 + 10, label: '4교시 (11:30~12:10)' },
      { p: 5, start: 13 * 60 + 10, end: 13 * 60 + 50, label: '5교시 (13:10~13:50)' },
      { p: 6, start: 14 * 60, end: 14 * 60 + 40, label: '6교시 (14:00~14:40)' },
      { p: 7, start: 14 * 60 + 50, end: 15 * 60 + 30, label: '7교시 (14:50~15:30)' },
    ];

    const current = schedule.find(
      (s) => totalMinutes >= s.start && totalMinutes <= s.end
    );
    if (current) {
      const cell = timetable[current.p - 1]?.[dayIndex];
      const subj = cell?.subject ? cell.subject : '수업 없음';
      const room = cell?.room ? ` (${cell.room})` : '';
      return `${current.label}: ${subj}${room}`;
    }

    if (totalMinutes < 9 * 60) return '아침 조회 / 조시 준비';
    if (totalMinutes > 12 * 60 + 10 && totalMinutes < 13 * 60 + 10)
      return '점심 시간 🍱';
    if (totalMinutes > 15 * 60 + 30) return '방과후 및 종례 / 개인 업무';

    return '쉬는 시간 ☕';
  };

  return (
    <header id="header" className="bg-[#050506] border-b border-white/5 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30">
      {/* Brand & Date */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-200 text-black flex items-center justify-center shadow-md shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-light tracking-tight text-white">
                에듀플래너 <span className="text-amber-200 text-xs font-semibold px-2 py-0.5 bg-amber-500/10 border border-amber-400/30 rounded-full">PRO</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              {profile.schoolName || '학교미설정'} · {profile.gradeClass || '담임'}
            </p>
          </div>
        </div>

        {/* Live Period Banner */}
        <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-slate-300">
          <Clock className="w-3.5 h-3.5 text-amber-300" />
          <span>{getPeriodInfo()}</span>
        </div>
      </div>

      {/* Center/Right Controls */}
      <div className="flex items-center gap-3">
        {/* Live Date & Time */}
        <div className="hidden sm:flex flex-col text-right">
          <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 justify-end">
            <Calendar className="w-3.5 h-3.5 text-amber-300" />
            {formattedDate}
          </span>
          <span className="text-xs text-slate-400 font-mono">{formattedTime}</span>
        </div>

        <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>

        {/* AI Quick Button */}
        <button
          id="btn-quick-ai"
          onClick={onOpenAi}
          className="flex items-center gap-2 px-3.5 py-2 bg-amber-200 hover:bg-amber-300 text-black text-xs font-semibold rounded-xl transition shadow-xs"
        >
          <Sparkles className="w-4 h-4 text-black" />
          <span>Gemini AI 도우미</span>
        </button>

        {/* Teacher Chip */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-full border border-white/20 bg-slate-800 text-amber-200 text-xs font-bold flex items-center justify-center">
            {profile.name.slice(0, 1) || '교'}
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-semibold text-white">{profile.name} 선생님</div>
            <div className="text-[10px] text-slate-400">{profile.subject || '전과목'}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
