import React, { useState } from 'react';
import {
  CheckSquare,
  Plus,
  Search,
  Filter,
  Trash2,
  Calendar,
  AlertTriangle,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import { TodoItem, TodoCategory, TodoPriority } from '../../types';

interface TodoTabProps {
  todos: TodoItem[];
  onAddTodo: (todo: Omit<TodoItem, 'id' | 'createdAt'>) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

export const TodoTab: React.FC<TodoTabProps> = ({
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'completed'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [taskText, setTaskText] = useState('');
  const [category, setCategory] = useState<TodoCategory>('학급경영');
  const [priority, setPriority] = useState<TodoPriority>('high');
  const [dueDate, setDueDate] = useState('');

  const categories: TodoCategory[] = [
    '학급경영',
    '행정업무',
    '수업준비',
    '평가/성적',
    '개인',
  ];

  const handleCreateTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    onAddTodo({
      task: taskText.trim(),
      category,
      priority,
      dueDate: dueDate || undefined,
      done: false,
    });
    setTaskText('');
    setDueDate('');
    setIsModalOpen(false);
  };

  const handleApplyPreset = (presetText: string, presetCat: TodoCategory, presetPrio: TodoPriority) => {
    setTaskText(presetText);
    setCategory(presetCat);
    setPriority(presetPrio);
    setIsModalOpen(true);
  };

  // Filter Todos
  const filteredTodos = todos.filter((t) => {
    const matchesSearch = t.task.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesPriority = selectedPriority === 'all' || t.priority === selectedPriority;
    const matchesStatus =
      selectedStatus === 'all'
        ? true
        : selectedStatus === 'active'
        ? !t.done
        : t.done;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  const getPriorityBadge = (p: TodoPriority) => {
    switch (p) {
      case 'high':
        return (
          <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>긴급</span>
          </span>
        );
      case 'medium':
        return (
          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-200 border border-amber-500/30 text-[10px] font-semibold">
            보통
          </span>
        );
      case 'low':
        return (
          <span className="px-2 py-0.5 rounded-md bg-white/10 text-slate-300 border border-white/10 text-[10px] font-medium">
            여유
          </span>
        );
    }
  };

  return (
    <div id="todo-tab" className="space-y-6">
      {/* Header & Main Actions */}
      <div className="bg-[#121214] p-5 rounded-2xl border border-white/5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-amber-300" />
            <h2 className="text-xl font-medium text-white tracking-tight">
              교무 및 학급 업무 To-Do 관리
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            행정 업무, 학급 경영, 수업 준비 및 개인 할 일을 우선순위별로 관리하세요.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-amber-200 hover:bg-amber-300 text-black text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>+ 새 업무 추가</span>
        </button>
      </div>

      {/* Preset Teacher Tasks */}
      <div className="bg-[#0A0A0B] p-4 rounded-2xl border border-white/5">
        <div className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>자주 등록하는 교사 업무 템플릿</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleApplyPreset('NEIS 생활기록부 기본사항 및 창체 입력', '평가/성적', 'high')}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-medium text-slate-200 transition shadow-2xs"
          >
            📌 NEIS 생활기록부 점검
          </button>
          <button
            onClick={() => handleApplyPreset('체험학습 참가 동의서 및 안전수칙 수거', '학급경영', 'high')}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-medium text-slate-200 transition shadow-2xs"
          >
            📌 체험학습 동의서 수거
          </button>
          <button
            onClick={() => handleApplyPreset('학부모 총회 및 학교 가정통신문 발송', '행정업무', 'medium')}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-medium text-slate-200 transition shadow-2xs"
          >
            📌 가정통신문 발송
          </button>
          <button
            onClick={() => handleApplyPreset('단원평가 채점 및 수행평가 성적 기록', '수업준비', 'medium')}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-medium text-slate-200 transition shadow-2xs"
          >
            📌 단원평가 채점 및 기록
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#121214] p-4 rounded-2xl border border-white/5 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="업무 제목으로 검색..."
              className="w-full pl-9 pr-3 py-2 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          {/* Status Segment */}
          <div className="flex bg-[#0A0A0B] p-1 rounded-xl text-xs font-semibold shrink-0 border border-white/5">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-3 py-1 rounded-lg transition ${
                selectedStatus === 'all'
                  ? 'bg-white/10 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              전체 ({todos.length})
            </button>
            <button
              onClick={() => setSelectedStatus('active')}
              className={`px-3 py-1 rounded-lg transition ${
                selectedStatus === 'active'
                  ? 'bg-white/10 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              진행 중 ({todos.filter((t) => !t.done).length})
            </button>
            <button
              onClick={() => setSelectedStatus('completed')}
              className={`px-3 py-1 rounded-lg transition ${
                selectedStatus === 'completed'
                  ? 'bg-white/10 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              완료 ({todos.filter((t) => t.done).length})
            </button>
          </div>
        </div>

        {/* Categories & Priority dropdowns */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            분류:
          </span>

          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
              selectedCategory === 'all'
                ? 'bg-amber-200 text-black border-amber-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            전체 카테고리
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                selectedCategory === cat
                  ? 'bg-amber-200 text-black border-amber-300 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}

          <div className="h-4 w-[1px] bg-white/10 mx-1 hidden sm:block"></div>

          <span className="text-xs font-semibold text-slate-400">우선순위:</span>
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="p-1.5 bg-[#0A0A0B] border border-white/10 rounded-lg text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
          >
            <option value="all">전체</option>
            <option value="high">긴급</option>
            <option value="medium">보통</option>
            <option value="low">여유</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-2.5">
        {filteredTodos.length === 0 ? (
          <div className="bg-[#121214] rounded-2xl border border-white/5 p-12 text-center text-slate-400">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400/80 mb-2" />
            <p className="font-semibold text-slate-200 text-sm">해당하는 업무 항목이 없습니다.</p>
            <p className="text-xs text-slate-500 mt-1">상단의 [+ 새 업무 추가] 버튼으로 등록해 보세요.</p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`p-4 bg-[#121214] rounded-2xl border transition flex items-center justify-between gap-4 shadow-2xs hover:shadow-xs ${
                todo.done
                  ? 'bg-black/30 border-white/5 opacity-50'
                  : todo.priority === 'high'
                  ? 'border-rose-500/30 hover:border-rose-500/50'
                  : 'border-white/5 hover:border-amber-400/30'
              }`}
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => onToggleTodo(todo.id)}
                  className="mt-0.5 w-5 h-5 text-amber-400 bg-black rounded border-white/20 focus:ring-amber-400 cursor-pointer shrink-0"
                />

                <div className="space-y-1 min-w-0 flex-1">
                  <div
                    className={`text-sm font-semibold text-white leading-snug break-words ${
                      todo.done ? 'line-through text-slate-500' : ''
                    }`}
                  >
                    {todo.task}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                    <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 font-medium border border-white/10">
                      {todo.category}
                    </span>

                    {getPriorityBadge(todo.priority)}

                    {todo.dueDate && (
                      <span className="flex items-center gap-1 font-mono text-amber-200">
                        <Calendar className="w-3 h-3 text-amber-300" />
                        마감: {todo.dueDate}
                      </span>
                    )}

                    <span className="text-slate-500 font-mono text-[10px]">
                      등록: {todo.createdAt}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onDeleteTodo(todo.id)}
                className="text-slate-500 hover:text-rose-400 transition p-2 rounded-lg hover:bg-rose-500/10 shrink-0"
                title="업무 삭제"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Modal Add Todo */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-[#121214] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-white/10 text-white">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
              <h3 className="font-bold text-lg text-white">새 업무 등록</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTodo} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  업무 내용
                </label>
                <input
                  type="text"
                  required
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="예: 체험학습 동의서 수거, 성적 마감 점검"
                  className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    분류 (카테고리)
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TodoCategory)}
                    className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    우선순위
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TodoPriority)}
                    className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    <option value="high">긴급 (우선처리)</option>
                    <option value="medium">보통</option>
                    <option value="low">여유</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  마감 기한 (선택)
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
