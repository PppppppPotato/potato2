import React, { useState } from 'react';
import {
  CalendarDays,
  Save,
  RotateCcw,
  Printer,
  Edit2,
  Check,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { TimetableGrid, TimetableCell } from '../../types';
import { defaultSubjects } from '../../data/defaultData';

interface TimetableTabProps {
  timetable: TimetableGrid;
  onSaveTimetable: (newTimetable: TimetableGrid) => void;
  onResetTimetable: () => void;
}

export const TimetableTab: React.FC<TimetableTabProps> = ({
  timetable,
  onSaveTimetable,
  onResetTimetable,
}) => {
  const [grid, setGrid] = useState<TimetableGrid>(timetable);
  const [selectedCell, setSelectedCell] = useState<{
    r: number;
    c: number;
  } | null>(null);

  // Modal edit form state
  const [subjectText, setSubjectText] = useState('');
  const [roomText, setRoomText] = useState('');
  const [colorClass, setColorClass] = useState('');
  const [noteText, setNoteText] = useState('');
  const [isSavedToast, setIsSavedToast] = useState(false);

  const days = ['월요일', '화요일', '수요일', '목요일', '금요일'];
  const times = [
    '09:00 - 09:40',
    '09:50 - 10:30',
    '10:40 - 11:20',
    '11:30 - 12:10',
    '13:10 - 13:50',
    '14:00 - 14:40',
    '14:50 - 15:30',
  ];

  const handleOpenEdit = (r: number, c: number) => {
    setSelectedCell({ r, c });
    const cell = grid[r][c];
    setSubjectText(cell?.subject || '');
    setRoomText(cell?.room || '');
    setColorClass(cell?.color || 'bg-blue-100 text-blue-800 border-blue-200');
    setNoteText(cell?.note || '');
  };

  const handleApplyCellEdit = () => {
    if (!selectedCell) return;
    const { r, c } = selectedCell;
    const newGrid = grid.map((row, rowIdx) =>
      row.map((cell, colIdx) => {
        if (rowIdx === r && colIdx === c) {
          return {
            subject: subjectText,
            room: roomText,
            color: colorClass,
            note: noteText,
          };
        }
        return cell;
      })
    );
    setGrid(newGrid);
    setSelectedCell(null);
  };

  const handleApplyPreset = (subjName: string, color: string) => {
    setSubjectText(subjName);
    setColorClass(color);
  };

  const handleSave = () => {
    onSaveTimetable(grid);
    setIsSavedToast(true);
    setTimeout(() => setIsSavedToast(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const currentDayIndex = new Date().getDay() - 1; // 0=Mon..4=Fri

  return (
    <div id="timetable-tab" className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-[#121214] p-5 rounded-2xl border border-white/5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-amber-300" />
            <h2 className="text-xl font-medium text-white tracking-tight">
              주간 시간표 및 수업 메모
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            각 교시 셀을 클릭하여 과목, 교실, 색상 및 수업 메모를 자유롭게 편집할 수 있습니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onResetTimetable}
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold rounded-xl border border-white/10 transition flex items-center gap-1.5"
            title="기본 시간표 초기화"
          >
            <RotateCcw className="w-4 h-4" />
            <span>초기화</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold rounded-xl border border-white/10 transition flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>인쇄하기</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-amber-200 hover:bg-amber-300 text-black text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            <Save className="w-4 h-4 text-black" />
            <span>시간표 저장</span>
          </button>
        </div>
      </div>

      {/* Saved Toast Notification */}
      {isSavedToast && (
        <div className="p-3 bg-emerald-600 text-white rounded-xl text-xs font-semibold flex items-center justify-between shadow-md animate-fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>주간 시간표 데이터가 성공적으로 저장되었습니다.</span>
          </div>
        </div>
      )}

      {/* Quick Subject Palette */}
      <div className="bg-[#0A0A0B] p-4 rounded-xl border border-white/5">
        <div className="text-xs font-bold text-slate-300 mb-2">
          과목 빠른 범례 (클릭하여 셀 편집 시 참조)
        </div>
        <div className="flex flex-wrap gap-2">
          {defaultSubjects.map((s) => (
            <span
              key={s.name}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${s.color}`}
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>

      {/* Timetable Grid Table */}
      <div className="bg-[#121214] rounded-2xl border border-white/5 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center min-w-[700px]">
            <thead>
              <tr className="bg-[#050506] text-white text-xs uppercase font-bold border-b border-white/5">
                <th className="p-3 w-28 border-r border-white/5 text-slate-400">교시 / 시간</th>
                {days.map((day, dIdx) => (
                  <th
                    key={day}
                    className={`p-3 border-r border-white/5 ${
                      currentDayIndex === dIdx ? 'bg-amber-400/20 text-amber-200' : 'text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5">
                      <span>{day}</span>
                      {currentDayIndex === dIdx && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-200 text-black text-[10px] font-black">
                          TODAY
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grid.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-white/5">
                  {/* Period Time Column */}
                  <td className="p-3 bg-[#0A0A0B] font-bold border-r border-white/5 text-slate-300 text-xs">
                    <div className="text-sm font-black text-amber-300">{rIdx + 1}교시</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                      {times[rIdx]}
                    </div>
                  </td>

                  {/* Day Cells */}
                  {row.map((cell, cIdx) => {
                    const isToday = currentDayIndex === cIdx;
                    const hasData = Boolean(cell?.subject);

                    return (
                      <td
                        key={cIdx}
                        onClick={() => handleOpenEdit(rIdx, cIdx)}
                        className={`p-2.5 border-r border-white/5 align-top h-24 transition cursor-pointer hover:bg-white/5 group relative ${
                          isToday ? 'bg-amber-400/5' : ''
                        }`}
                      >
                        {hasData ? (
                          <div className="h-full flex flex-col justify-between p-2 rounded-xl border border-white/10 bg-white/5 shadow-2xs group-hover:border-amber-400/30 transition">
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span
                                  className="px-2 py-0.5 rounded text-xs font-bold border bg-amber-400/20 text-amber-200 border-amber-400/30"
                                >
                                  {cell.subject}
                                </span>
                                <Edit2 className="w-3 h-3 text-slate-500 group-hover:text-amber-300 transition" />
                              </div>

                              {cell.room && (
                                <div className="text-[11px] text-slate-300 font-medium text-left">
                                  📍 {cell.room}
                                </div>
                              )}
                            </div>

                            {cell.note && (
                              <div className="text-[10px] text-slate-400 text-left truncate pt-1 border-t border-white/5">
                                📝 {cell.note}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs font-medium rounded-xl border border-dashed border-white/10 group-hover:border-amber-400/40 group-hover:text-amber-300 transition p-2">
                            <Plus className="w-4 h-4 mb-0.5 opacity-60" />
                            <span>입력</span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Cell Edit */}
      {selectedCell && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-[#121214] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-white/10 space-y-4 text-white">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <h3 className="font-bold text-base text-white">
                수업 및 교시 상세 편집 ({selectedCell.r + 1}교시, {days[selectedCell.c]})
              </h3>
              <button
                onClick={() => setSelectedCell(null)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Preset Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                과목 빠른 선택
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1.5 bg-[#0A0A0B] rounded-xl border border-white/10">
                {defaultSubjects.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => handleApplyPreset(s.name, s.color)}
                    className={`px-2 py-0.5 rounded text-xs font-bold border transition ${s.color}`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                과목명
              </label>
              <input
                type="text"
                value={subjectText}
                onChange={(e) => setSubjectText(e.target.value)}
                placeholder="예: 국어, 수학, 동아리"
                className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                교실 / 위치
              </label>
              <input
                type="text"
                value={roomText}
                onChange={(e) => setRoomText(e.target.value)}
                placeholder="예: 3-1교실, 과학실, 강당"
                className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                수업 메모 / 준비물
              </label>
              <textarea
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="예: 단소 준비물 안내, 단원평가 실시"
                className="w-full p-2.5 bg-[#0A0A0B] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubjectText('');
                  setRoomText('');
                  setNoteText('');
                }}
                className="px-3 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-semibold text-xs rounded-xl border border-rose-500/20 transition"
              >
                셀 비우기
              </button>
              <button
                type="button"
                onClick={() => setSelectedCell(null)}
                className="flex-1 py-2 bg-white/10 hover:bg-white/20 text-slate-300 font-semibold text-xs rounded-xl transition"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleApplyCellEdit}
                className="flex-1 py-2 bg-amber-200 hover:bg-amber-300 text-black font-bold text-xs rounded-xl transition"
              >
                적용하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
