import React, { useState, useEffect } from 'react';
import {
  Settings,
  User,
  Download,
  Upload,
  RotateCcw,
  Check,
  Server,
  ShieldCheck,
  Building,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { TeacherProfile, AppState } from '../../types';

interface SettingsTabProps {
  profile: TeacherProfile;
  onUpdateProfile: (newProfile: TeacherProfile) => void;
  onExportData: () => void;
  onImportData: (file: File) => void;
  onResetData: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  profile,
  onUpdateProfile,
  onExportData,
  onImportData,
  onResetData,
}) => {
  const [name, setName] = useState(profile.name);
  const [schoolName, setSchoolName] = useState(profile.schoolName);
  const [gradeClass, setGradeClass] = useState(profile.gradeClass);
  const [subject, setSubject] = useState(profile.subject);

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [serverStatus, setServerStatus] = useState<'checking' | 'ok' | 'error'>('checking');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? setServerStatus('ok') : setServerStatus('error')))
      .catch(() => setServerStatus('error'));
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      schoolName,
      gradeClass,
      subject,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportData(file);
    }
  };

  return (
    <div id="settings-tab" className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-6 h-6 text-slate-700" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              환경 설정 및 데이터 관리
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            교사 프로필 정보 설정, 서버 연결 상태 확인 및 로컬 데이터 백업/복구를 관리합니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-base text-slate-900">교사 프로필 설정</h3>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                성함 (선생님)
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                소속 학교명
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="예: 대한초등학교"
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                담당 학년 / 반 / 역할
              </label>
              <input
                type="text"
                value={gradeClass}
                onChange={(e) => setGradeClass(e.target.value)}
                placeholder="예: 3학년 1반 담임"
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                담당 과목
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="예: 담임 (전과목), 국어, 수학"
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center justify-center gap-1.5"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>프로필이 저장되었습니다!</span>
                </>
              ) : (
                <span>프로필 정보 저장</span>
              )}
            </button>
          </form>
        </div>

        {/* Backup & Restore */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 mb-4">
              <ShieldCheck className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-base text-slate-900">데이터 백업 및 서버 상태</h3>
            </div>

            {/* Server Status Badge */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-slate-600" />
                <span className="font-semibold text-slate-700">Gemini AI 서버 연동:</span>
              </div>

              {serverStatus === 'ok' ? (
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>정상 연결됨 (@google/genai)</span>
                </span>
              ) : serverStatus === 'checking' ? (
                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                  확인 중...
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]">
                  오류 (서버 재시작 필요)
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              모든 데이터(시간표, 업무 To-Do, 연락처, 학생 상담일지)는 선생님의 브라우저 로컬 저장소에 안전하게 보호되며, 외부로 유출되지 않습니다.
              컴퓨터를 교체하거나 백업이 필요한 경우 JSON 파일로 내보내기/복구할 수 있습니다.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={onExportData}
                className="p-4 bg-slate-50 hover:bg-blue-50/80 border border-slate-200 hover:border-blue-300 rounded-xl transition text-center space-y-1.5 group"
              >
                <Download className="w-6 h-6 text-blue-600 mx-auto group-hover:scale-110 transition" />
                <div className="text-xs font-bold text-slate-800 group-hover:text-blue-700">
                  데이터 백업 (JSON 내보내기)
                </div>
                <div className="text-[10px] text-slate-400">
                  전체 기록을 컴퓨터에 저장
                </div>
              </button>

              <label className="p-4 bg-slate-50 hover:bg-purple-50/80 border border-slate-200 hover:border-purple-300 rounded-xl transition text-center space-y-1.5 cursor-pointer group">
                <Upload className="w-6 h-6 text-purple-600 mx-auto group-hover:scale-110 transition" />
                <div className="text-xs font-bold text-slate-800 group-hover:text-purple-700">
                  데이터 복구 (JSON 불러오기)
                </div>
                <div className="text-[10px] text-slate-400">
                  백업한 JSON 파일에서 복원
                </div>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">
              샘플 기본 데이터로 초기화하기:
            </span>
            <button
              onClick={onResetData}
              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl border border-rose-200 transition flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>기본 데이터 초기화</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
