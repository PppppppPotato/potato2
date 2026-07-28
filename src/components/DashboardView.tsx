import React, { useState } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Plus,
  Sparkles,
  ArrowRight,
  Calendar,
  X,
  Trash2,
  Users,
  BookOpen,
} from 'lucide-react';
import {
  AppState,
  TabType,
  DDayItem,
  TodoItem,
  CounselingItem,
} from '../types';

interface DashboardViewProps {
  state: AppState;
  setActiveTab: (tab: TabType) => void;
  onToggleTodo: (id: string) => void;
  onAddTodo: (task: string, priority: 'high' | 'medium' | 'low') => void;
  onAddDDay: (item: Omit<DDayItem, 'id'>) => void;
  onDeleteDDay: (id: string) => void;
  onTriggerAiForCounseling: (counseling: CounselingItem) => void;
  onTriggerAiPreset: (prompt: string, mode: 'message' | 'report' | 'quiz') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  setActiveTab,
  onToggleTodo,
  onAddTodo,
  onAddDDay,
  onDeleteDDay,
  onTriggerAiForCounseling,
  onTriggerAiPreset,
}) => {
  const [quickTaskText, setQuickTaskText] = useState('');
  const [isDDayModalOpen, setIsDDayModalOpen] = useState(false);

  // DDay Form State
  const [ddayTitle, setDDayTitle] = useState('');
  const [ddayDate, setDDayDate] = useState('');
  const [ddayCategory, setDDayCategory] = useState<DDayItem['category']>('시학/방학');

  const today = new Date();
  const dayIndex = today.getDay() - 1; // 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri

  // D-Day Calculations
  const getDDayDiff = (targetStr: string) => {
    const target = new Date(targetStr);
    target.setHours(0, 0, 0, 0);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'D-DAY';
    if (diffDays > 0) return `D-${diffDays}`;
    return `D+${Math.abs(diffDays)}`;
  };

  // Filter urgent & high priority todos
  const urgentTodos = state.todos.filter((t) => !t.done && t.priority === 'high');
  const activeTodos = state.todos.filter((t) => !t.done);
  const completedCount = state.todos.filter((t) => t.done).length;

  const handleQuickAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTaskText.trim()) return;
    onAddTodo(quickTaskText.trim(), 'high');
    setQuickTaskText('');
  };

  const handleCreateDDay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ddayTitle || !ddayDate) return;
    onAddDDay({
      title: ddayTitle,
      targetDate: ddayDate,
      category: ddayCategory,
    });
    setDDayTitle('');
    setDDayDate('');
    setIsDDayModalOpen(false);
  };

  return (
    <div id="dashboard-view" className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-[#121214] border border-white/10 text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-8">
          <Sparkles className="w-64 h-64 text-amber-200" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 rounded-full text-xs font-semibold text-amber-200 mb-2 border border-amber-400/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>에듀플래너 PRO 대시보드</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white">
              안녕하세요, <span className="text-amber-200 font-medium italic">{state.profile.name}</span> 선생님! 👋
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {state.profile.schoolName} {state.profile.gradeClass} · 오늘도 힘차고 유익한 하루를 응원합니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDDayModalOpen(true)}
              className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl border border-white/10 transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-amber-300" />
              <span>D-Day 일정 추가</span>
            </button>
            <button
              onClick={() => setActiveTab('ai-assistant')}
              className="px-4 py-2 bg-amber-200 hover:bg-amber-300 text-black text-xs font-bold rounded-xl transition shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>AI 교무 도우미</span>
            </button>
          </div>
        </div>

        {/* D-Day Strip */}
        <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {state.ddays.map((d) => (
            <div
              key={d.id}
              className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-center justify-between group hover:bg-white/10 transition"
            >
              <div>
                <div className="text-[11px] text-amber-200/80 flex items-center gap-1 font-medium">
                  <span>{d.category}</span>
                </div>
                <div className="font-semibold text-sm text-white truncate max-w-[120px]">
                  {d.title}
                </div>
                <div className="text-[10px] text-slate-400">{d.targetDate}</div>
              </div>
              <div className="flex items-center gap-1">
                <span className="px-2 py-1 bg-amber-200 text-black font-black text-xs rounded-lg shadow-xs">
                  {getDDayDiff(d.targetDate)}
                </span>
                <button
                  onClick={() => onDeleteDDay(d.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-400 transition p-1"
                  title="삭제"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          onClick={() => setActiveTab('timetable')}
          className="bg-[#121214] p-4 rounded-xl border border-white/5 shadow-xs hover:border-amber-400/40 transition cursor-pointer flex items-center gap-3.5"
        >
          <div className="w-11 h-11 rounded-xl bg-white/5 text-amber-200 flex items-center justify-center shrink-0 border border-white/5">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">오늘 수업</div>
            <div className="text-lg font-bold text-white">
              {dayIndex >= 0 && dayIndex < 5
                ? state.timetable.filter((r) => r[dayIndex]?.subject).length
                : 0}
              <span className="text-xs font-normal text-slate-400 ml-1">교시</span>
            </div>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('todo')}
          className="bg-[#121214] p-4 rounded-xl border border-white/5 shadow-xs hover:border-amber-400/40 transition cursor-pointer flex items-center gap-3.5"
        >
          <div className="w-11 h-11 rounded-xl bg-rose-500/10 text-rose-300 flex items-center justify-center shrink-0 border border-rose-500/20">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">긴급 업무</div>
            <div className="text-lg font-bold text-white">
              {urgentTodos.length}
              <span className="text-xs font-normal text-slate-400 ml-1">건 남음</span>
            </div>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('counseling')}
          className="bg-[#121214] p-4 rounded-xl border border-white/5 shadow-xs hover:border-amber-400/40 transition cursor-pointer flex items-center gap-3.5"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-500/20">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">상담 기록</div>
            <div className="text-lg font-bold text-white">
              {state.counselings.length}
              <span className="text-xs font-normal text-slate-400 ml-1">건 누적</span>
            </div>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('contacts')}
          className="bg-[#121214] p-4 rounded-xl border border-white/5 shadow-xs hover:border-amber-400/40 transition cursor-pointer flex items-center gap-3.5"
        >
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-300 flex items-center justify-center shrink-0 border border-purple-500/20">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">주소록 연락처</div>
            <div className="text-lg font-bold text-white">
              {state.contacts.length}
              <span className="text-xs font-normal text-slate-400 ml-1">명</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3 Column Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Today's Schedule */}
        <div className="bg-[#121214] rounded-2xl border border-white/5 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                <h3 className="font-medium text-base text-white">오늘의 일과 & 시간표</h3>
              </div>
              <button
                onClick={() => setActiveTab('timetable')}
                className="text-xs font-semibold text-amber-200 hover:text-amber-300 flex items-center gap-1"
              >
                <span>전체 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {dayIndex < 0 || dayIndex >= 5 ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                <p className="text-2xl mb-2">☕</p>
                <p className="font-medium text-slate-200">오늘은 즐거운 주말입니다!</p>
                <p className="text-xs text-slate-500 mt-1">
                  평일 일과 및 주간 시간표는 시간표 탭에서 확인하실 수 있습니다.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {state.timetable.map((row, idx) => {
                  const cell = row[dayIndex];
                  const periodNum = idx + 1;
                  const hasSubject = Boolean(cell?.subject);

                  return (
                    <div
                      key={periodNum}
                      className={`p-3 rounded-xl border flex items-center justify-between transition ${
                        hasSubject
                          ? 'bg-white/5 border-white/10 hover:border-amber-400/40 text-white'
                          : 'bg-black/20 border-dashed border-white/5 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-white/10 text-slate-200 text-xs font-bold flex items-center justify-center shrink-0">
                          {periodNum}
                        </span>
                        <div>
                          {hasSubject ? (
                            <div className="flex items-center gap-2">
                              <span
                                className="px-2 py-0.5 rounded text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-400/30"
                              >
                                {cell.subject}
                              </span>
                              {cell.room && (
                                <span className="text-xs text-slate-400">
                                  {cell.room}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs text-slate-500 font-medium">수업 없음</span>
                          )}
                        </div>
                      </div>

                      {hasSubject && (
                        <span className="text-[11px] text-slate-400 font-mono">
                          {periodNum === 1 && '09:00~09:40'}
                          {periodNum === 2 && '09:50~10:30'}
                          {periodNum === 3 && '10:40~11:20'}
                          {periodNum === 4 && '11:30~12:10'}
                          {periodNum === 5 && '13:10~13:50'}
                          {periodNum === 6 && '14:00~14:40'}
                          {periodNum === 7 && '14:50~15:30'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Urgent To-Do & Quick Task Input */}
        <div className="bg-[#121214] rounded-2xl border border-white/5 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                <h3 className="font-medium text-base text-white">우선 처리 업무</h3>
                <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                  {urgentTodos.length}
                </span>
              </div>
              <button
                onClick={() => setActiveTab('todo')}
                className="text-xs font-semibold text-amber-200 hover:text-amber-300 flex items-center gap-1"
              >
                <span>전체 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Task Input Form */}
            <form onSubmit={handleQuickAddTodo} className="mb-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={quickTaskText}
                  onChange={(e) => setQuickTaskText(e.target.value)}
                  placeholder="새 긴급 업무 바로 입력..."
                  className="flex-1 px-3 py-2 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-amber-200 hover:bg-amber-300 text-black text-xs font-bold rounded-xl transition flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>추가</span>
                </button>
              </div>
            </form>

            {/* Urgent Task List */}
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {urgentTodos.length === 0 ? (
                <div className="py-10 text-center text-slate-400 text-xs">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400/80 mb-2" />
                  <p className="font-semibold text-slate-300">긴급 업무가 모두 완료되었습니다!</p>
                  <p className="mt-0.5 text-slate-500">여유롭게 다음 수업이나 학급 활동을 준비하세요.</p>
                </div>
              ) : (
                urgentTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 hover:bg-rose-500/15 transition"
                  >
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => onToggleTodo(todo.id)}
                      className="mt-0.5 w-4 h-4 text-amber-400 bg-black rounded border-white/20 focus:ring-amber-400 cursor-pointer"
                    />
                    <div className="flex-1">
                      <div className="text-xs font-bold text-white leading-snug">
                        {todo.task}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                        <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-medium border border-rose-500/30">
                          {todo.category}
                        </span>
                        {todo.dueDate && (
                          <span className="font-mono text-amber-300 font-semibold">
                            마감: {todo.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-white/5 text-xs text-slate-400 flex justify-between items-center mt-4">
            <span>진행 중: <b className="text-white">{activeTodos.length}</b>건</span>
            <span>완료: <b className="text-white">{completedCount}</b>건</span>
          </div>
        </div>

        {/* Column 3: Recent Counseling & AI Action */}
        <div className="bg-[#121214] rounded-2xl border border-white/5 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                <h3 className="font-medium text-base text-white">최근 상담 기록</h3>
              </div>
              <button
                onClick={() => setActiveTab('counseling')}
                className="text-xs font-semibold text-amber-200 hover:text-amber-300 flex items-center gap-1"
              >
                <span>전체 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {state.counselings.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  <p>등록된 상담 기록이 없습니다.</p>
                  <button
                    onClick={() => setActiveTab('counseling')}
                    className="mt-2 text-xs font-semibold text-amber-200 underline"
                  >
                    + 새 상담 기록 작성하기
                  </button>
                </div>
              ) : (
                state.counselings.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-2 hover:border-amber-400/30 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-white">
                          {item.studentName}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold border border-emerald-500/30">
                          {item.tag}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {item.content}
                    </p>

                    <div className="pt-1.5 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-medium">
                        구분: {item.type}
                      </span>
                      <button
                        onClick={() => onTriggerAiForCounseling(item)}
                        className="px-2 py-1 bg-amber-200 hover:bg-amber-300 text-black text-[10px] font-bold rounded-lg transition flex items-center gap-1 shadow-2xs"
                      >
                        <Sparkles className="w-3 h-3 text-black" />
                        <span>생기부 행특 초안 생성</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Presets Quick Access Bar */}
      <div className="bg-[#121214] border border-amber-400/20 p-5 rounded-2xl shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <h3 className="font-medium text-sm text-white">
              Gemini AI 교무 도우미 빠른 실행
            </h3>
          </div>
          <span className="text-xs text-amber-200/80 font-medium">
            원클릭으로 교사 업무 문구를 자동 생성하세요
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() =>
              onTriggerAiPreset(
                '3학년 1반 학부모님들께 전달할 다음 주 현장체험학습 준비물 및 주의사항 안내 메시지를 다정하고 정중한 어조로 작성해 줘.',
                'message'
              )
            }
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-left transition shadow-2xs group"
          >
            <div className="text-xs font-bold text-amber-200 group-hover:text-amber-300 flex items-center gap-1">
              <span>✉️ 학부모 체험학습 안내문</span>
              <ArrowRight className="w-3 h-3 text-amber-300 group-hover:translate-x-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
              체험학습 준비물 및 안전수칙 다정한 메시지
            </p>
          </button>

          <button
            onClick={() =>
              onTriggerAiPreset(
                '평소 책임감이 강하고 수학적 탐구력이 뛰어난 학생의 생활기록부 행동특성 및 종합의견(행특) 문장 3가지를 교육적으로 다듬어 줘.',
                'report'
              )
            }
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-left transition shadow-2xs group"
          >
            <div className="text-xs font-bold text-amber-200 group-hover:text-amber-300 flex items-center gap-1">
              <span>📜 생기부 행특 문장 추천</span>
              <ArrowRight className="w-3 h-3 text-amber-300 group-hover:translate-x-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
              학생 상담/특성 바탕으로 생활기록부 문장 다듬기
            </p>
          </button>

          <button
            onClick={() =>
              onTriggerAiPreset(
                '초등학교 3학년 사회 과목 [우리 고장의 환경과 특징] 단원에 대한 흥미로운 수업 차시 도입 활동 및 O/X 퀴즈 3문항을 만들어 줘.',
                'quiz'
              )
            }
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-left transition shadow-2xs group"
          >
            <div className="text-xs font-bold text-amber-200 group-hover:text-amber-300 flex items-center gap-1">
              <span>💡 수업 아이디어 & 퀴즈 생성</span>
              <ArrowRight className="w-3 h-3 text-amber-300 group-hover:translate-x-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
              차시 학습 도입 활동 및 학생 형성평가 퀴즈
            </p>
          </button>
        </div>
      </div>

      {/* D-Day Create Modal */}
      {isDDayModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-[#121214] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-white/10 text-white">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
              <h3 className="font-bold text-lg text-white">새 D-Day 일정 추가</h3>
              <button
                onClick={() => setIsDDayModalOpen(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDDay} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  일정 제목
                </label>
                <input
                  type="text"
                  required
                  value={ddayTitle}
                  onChange={(e) => setDDayTitle(e.target.value)}
                  placeholder="예: 여름방학식, 학부모 상담주간"
                  className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  목표 날짜
                </label>
                <input
                  type="date"
                  required
                  value={ddayDate}
                  onChange={(e) => setDDayDate(e.target.value)}
                  className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  구분
                </label>
                <select
                  value={ddayCategory}
                  onChange={(e) =>
                    setDDayCategory(e.target.value as DDayItem['category'])
                  }
                  className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                >
                  <option value="시학/방학">시학 / 방학</option>
                  <option value="시험/평가">시험 / 평가</option>
                  <option value="행사/업무">행사 / 업무</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDDayModalOpen(false)}
                  className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-slate-300 font-semibold text-xs rounded-xl transition"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-amber-200 hover:bg-amber-300 text-black font-bold text-xs rounded-xl transition"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
