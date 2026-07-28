import React, { useState } from 'react';
import {
  MessageSquare,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Calendar,
  User,
  Tag,
  CheckCircle,
  X,
  FileText,
} from 'lucide-react';
import {
  CounselingItem,
  CounselingType,
  CounselingTag,
} from '../../types';

interface CounselingTabProps {
  counselings: CounselingItem[];
  onAddCounseling: (counseling: Omit<CounselingItem, 'id' | 'createdAt'>) => void;
  onDeleteCounseling: (id: string) => void;
  onTriggerAiForCounseling: (counseling: CounselingItem) => void;
}

export const CounselingTab: React.FC<CounselingTabProps> = ({
  counselings,
  onAddCounseling,
  onDeleteCounseling,
  onTriggerAiForCounseling,
}) => {
  const [searchStudent, setSearchStudent] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [studentName, setStudentName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<CounselingType>('학생상담');
  const [tag, setTag] = useState<CounselingTag>('교우관계');
  const [content, setContent] = useState('');
  const [followUp, setFollowUp] = useState('');

  const tags: CounselingTag[] = [
    '교우관계',
    '학업/진로',
    '가정/생활',
    '행동특성',
    '건강/안전',
    '기타',
  ];

  const handleCreateCounseling = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !content.trim()) return;

    onAddCounseling({
      studentName: studentName.trim(),
      date,
      type,
      tag,
      content: content.trim(),
      followUp: followUp.trim() || undefined,
    });

    setStudentName('');
    setContent('');
    setFollowUp('');
    setIsModalOpen(false);
  };

  // Filter counselings
  const filteredCounselings = counselings.filter((c) => {
    const matchesName =
      c.studentName.toLowerCase().includes(searchStudent.toLowerCase()) ||
      c.content.toLowerCase().includes(searchStudent.toLowerCase());
    const matchesTag = selectedTag === 'all' || c.tag === selectedTag;

    return matchesName && matchesTag;
  });

  return (
    <div id="counseling-tab" className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              학생 및 학부모 상담일지
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            상담 내용 및 지도 계획을 개별적으로 기록하고, AI를 통해 생활기록부 특기사항 문장으로 변환하세요.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ 상담 기록 작성</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchStudent}
              onChange={(e) => setSearchStudent(e.target.value)}
              placeholder="학생 이름 또는 상담 내용 검색..."
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <button
            onClick={() => setSelectedTag('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
              selectedTag === 'all'
                ? 'bg-emerald-700 text-white border-emerald-700 font-bold'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            전체 주제 ({counselings.length})
          </button>
          {tags.map((t) => {
            const count = counselings.filter((c) => c.tag === t).length;
            return (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                  selectedTag === t
                    ? 'bg-emerald-700 text-white border-emerald-700 font-bold'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {t} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Counseling Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCounselings.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
            <MessageSquare className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="font-semibold text-slate-700 text-sm">상담 기록이 존재하지 않습니다.</p>
            <p className="text-xs text-slate-400 mt-1">상단의 [+ 상담 기록 작성] 버튼으로 기록해 보세요.</p>
          </div>
        ) : (
          filteredCounselings.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-xs hover:border-emerald-300 transition flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-slate-900">
                        {item.studentName} 학생
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold border border-slate-200">
                        {item.type}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                        {item.tag}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{item.date}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteCounseling(item.id)}
                    className="text-slate-300 hover:text-rose-500 transition p-1"
                    title="상담 기록 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700">상담 주요 내용</div>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50/80 p-3 rounded-xl border border-slate-200/60 whitespace-pre-wrap">
                    {item.content}
                  </p>

                  {item.followUp && (
                    <div className="text-xs bg-emerald-50/60 border border-emerald-100 p-2.5 rounded-xl">
                      <span className="font-bold text-emerald-900 text-[11px]">
                        💡 조치 및 후속 지도 계획:
                      </span>
                      <p className="text-emerald-800 text-xs mt-0.5">
                        {item.followUp}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom AI Trigger Banner */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono">
                  등록일: {item.createdAt}
                </span>

                <button
                  onClick={() => onTriggerAiForCounseling(item)}
                  className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>생기부 행특 초안 생성</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Add Counseling */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900">새 상담 기록 작성</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCounseling} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    학생 성명 *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="예: 김민수"
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    상담 일자 *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    상담 대상 / 구분 *
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as CounselingType)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="학생상담">학생상담</option>
                    <option value="학부모상담">학부모상담</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    주제 태그 *
                  </label>
                  <select
                    value={tag}
                    onChange={(e) => setTag(e.target.value as CounselingTag)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {tags.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  상담 주요 내용 *
                </label>
                <textarea
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="상담 과정에서 파악한 학생의 특성, 호소 사항, 대화 주요 내용을 입력하세요."
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  조치 및 후속 지도 계획 (선택)
                </label>
                <input
                  type="text"
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  placeholder="예: 모둠 재배치, 수학 학습지 지원, 2차 상담 진행"
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl transition"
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
