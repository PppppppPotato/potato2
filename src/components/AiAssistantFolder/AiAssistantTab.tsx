import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  Copy,
  Check,
  Send,
  RotateCcw,
  BookOpen,
  Mail,
  FileCheck,
  Lightbulb,
  PlusCircle,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import Markdown from 'react-markdown';

interface AiAssistantTabProps {
  initialPrompt?: string;
  initialMode?: 'message' | 'report' | 'quiz' | 'custom';
  onAddTodoFromAi?: (task: string) => void;
}

export const AiAssistantTab: React.FC<AiAssistantTabProps> = ({
  initialPrompt = '',
  initialMode = 'custom',
  onAddTodoFromAi,
}) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [mode, setMode] = useState<'message' | 'report' | 'quiz' | 'custom'>(
    initialMode
  );
  const [loading, setLoading] = useState(false);
  const [resultText, setResultText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSavedToTodo, setIsSavedToTodo] = useState(false);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
    if (initialMode) {
      setMode(initialMode);
    }
  }, [initialPrompt, initialMode]);

  const handleGenerate = async (targetMode?: 'message' | 'report' | 'quiz' | 'custom') => {
    const activeMode = targetMode || mode;
    if (!prompt.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setResultText('');
    setCopied(false);
    setIsSavedToTodo(false);

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          mode: activeMode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gemini API 호출에 실패했습니다.');
      }

      setResultText(data.text);
    } catch (err: any) {
      setErrorMsg(err.message || '서버 통신 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToTodo = () => {
    if (!resultText || !onAddTodoFromAi) return;
    const firstLine = resultText.split('\n')[0].replace(/[*#]/g, '').trim();
    onAddTodoFromAi(firstLine ? `[AI 생성] ${firstLine.slice(0, 40)}...` : 'AI 작성 생성 과제 확인');
    setIsSavedToTodo(true);
    setTimeout(() => setIsSavedToTodo(false), 2500);
  };

  const handleApplyPreset = (
    presetPrompt: string,
    presetMode: 'message' | 'report' | 'quiz' | 'custom'
  ) => {
    setPrompt(presetPrompt);
    setMode(presetMode);
  };

  return (
    <div id="ai-assistant-tab" className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-15 pointer-events-none flex items-center pr-8">
          <Bot className="w-64 h-64 text-blue-200" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 rounded-full text-xs font-semibold text-blue-200 border border-blue-400/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Gemini 3.6 Flash 모델 탑재</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Gemini AI 교무 도우미
          </h2>
          <p className="text-blue-200 text-xs mt-1 max-w-2xl leading-relaxed">
            학교 선생님들의 과중한 문서·안내문 및 생활기록부 작성 부담을 덜어드리는 맞춤형 AI 비서입니다.
            요청사항을 입력하면 1~2초 만에 다정하고 교육적인 한국어 문장을 생성합니다.
          </p>
        </div>
      </div>

      {/* Preset Buttons Grid */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span>선생님이 자주 사용하는 대표 프롬프트 템플릿</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() =>
              handleApplyPreset(
                '3학년 1반 학부모님들께 보낼 내일 체험학습 준비물 및 안전 주의사항 안내문 작성해 줘. 다정하고 정중한 어조로 요약해서 써 줘.',
                'message'
              )
            }
            className="p-3 bg-slate-50 hover:bg-blue-50/80 border border-slate-200 hover:border-blue-300 rounded-xl text-left transition space-y-1 group"
          >
            <div className="flex items-center gap-2 font-bold text-xs text-slate-900 group-hover:text-blue-700">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>학부모 안내 메시지</span>
            </div>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              체험학습, 학부모 상담주간, 방학 생활 수칙 안내문
            </p>
          </button>

          <button
            onClick={() =>
              handleApplyPreset(
                '책임감이 강하고 학업 성취도가 높으며 교우관계가 원만한 학생의 생활기록부 행동특성 및 종합의견(행특) 추천 문장 3가지를 교육적으로 작성해 줘.',
                'report'
              )
            }
            className="p-3 bg-slate-50 hover:bg-purple-50/80 border border-slate-200 hover:border-purple-300 rounded-xl text-left transition space-y-1 group"
          >
            <div className="flex items-center gap-2 font-bold text-xs text-slate-900 group-hover:text-purple-700">
              <FileCheck className="w-4 h-4 text-purple-600" />
              <span>생기부 행특 문구 초안</span>
            </div>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              상담 내용 기반 생기부 특특사항 및 종합의견 추천
            </p>
          </button>

          <button
            onClick={() =>
              handleApplyPreset(
                '초등학교 3학년 과학 [동물의 한살이] 단원의 도입 흥미유발 질문과 수업 확인 퀴즈 3문항을 만들어 줘.',
                'quiz'
              )
            }
            className="p-3 bg-slate-50 hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-300 rounded-xl text-left transition space-y-1 group"
          >
            <div className="flex items-center gap-2 font-bold text-xs text-slate-900 group-hover:text-emerald-700">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>수업 아이디어 & 퀴즈</span>
            </div>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              차시 학습 도입 활동 및 형성평가 문제 제작
            </p>
          </button>

          <button
            onClick={() =>
              handleApplyPreset(
                '학급 규칙 준수 및 청소 지도에 대한 학생 지도 조언 및 학부모 협조 요청 문구를 정중하게 다듬어 줘.',
                'custom'
              )
            }
            className="p-3 bg-slate-50 hover:bg-amber-50/80 border border-slate-200 hover:border-amber-300 rounded-xl text-left transition space-y-1 group"
          >
            <div className="flex items-center gap-2 font-bold text-xs text-slate-900 group-hover:text-amber-700">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>공문/지도 문구 가공</span>
            </div>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              교사 메시지 및 학급 규칙 안내문 다듬기
            </p>
          </button>
        </div>
      </div>

      {/* Input Prompt Box */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Gemini AI 프롬프트 요청 내용
          </label>
          <textarea
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="예: '3학년 1반 학부모님들께 보낼 내일 현장체험학습 준비물 안내 다정한 말투로 작성해 줘' 또는 '상담 내용을 바탕으로 생기부 특기사항 다듬어 줘'"
            className="w-full p-4 border border-slate-200 rounded-xl text-xs leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-inner"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">생성 유형:</span>
            <select
              value={mode}
              onChange={(e) =>
                setMode(e.target.value as 'message' | 'report' | 'quiz' | 'custom')
              }
              className="p-2 border border-slate-200 rounded-xl text-xs bg-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="message">✉️ 가정통신문 / 안내 메시지</option>
              <option value="report">📜 생기부 행특 / 상담 정리</option>
              <option value="quiz">💡 수업 아이디어 / 퀴즈</option>
              <option value="custom">💬 자유 대화 / 문장 가공</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setPrompt('');
                setResultText('');
                setErrorMsg('');
              }}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>지우기</span>
            </button>

            <button
              onClick={() => handleGenerate()}
              disabled={loading || !prompt.trim()}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition shadow-md flex items-center gap-2 shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                  <span>AI가 작성 중입니다...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>생성하기</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Error Message Display */}
      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-xs font-semibold">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* Result Card */}
      {resultText && (
        <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-md space-y-4 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">
                Gemini AI 생성 결과
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {onAddTodoFromAi && (
                <button
                  onClick={handleSaveToTodo}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition flex items-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-blue-600" />
                  <span>{isSavedToTodo ? 'To-Do 추가됨!' : 'To-Do에 등록'}</span>
                </button>
              )}

              <button
                onClick={handleCopy}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow-2xs flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>클립보드 복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>복사하기</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200/80 text-xs leading-relaxed text-slate-800 space-y-2 font-sans">
            <Markdown>{resultText}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
};
