import React, { useState, useEffect } from 'react';
import { AppState, TabType, TimetableGrid, TodoItem, ContactItem, CounselingItem, DDayItem, TeacherProfile } from './types';
import { loadAppState, saveAppState, resetAppState } from './utils/storage';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { TimetableTab } from './components/TimetableFolder/TimetableTab';
import { TodoTab } from './components/TodoFolder/TodoTab';
import { ContactsTab } from './components/ContactsFolder/ContactsTab';
import { CounselingTab } from './components/CounselingFolder/CounselingTab';
import { AiAssistantTab } from './components/AiAssistantFolder/AiAssistantTab';
import { SettingsTab } from './components/SettingsFolder/SettingsTab';
import { defaultState } from './data/defaultData';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // AI Prompt State transfer between tabs
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiMode, setAiMode] = useState<'message' | 'report' | 'quiz' | 'custom'>('custom');

  // Save state on any change
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Timetable Actions
  const handleSaveTimetable = (newTimetable: TimetableGrid) => {
    setState((prev) => ({ ...prev, timetable: newTimetable }));
  };

  const handleResetTimetable = () => {
    if (window.confirm('기본 주간 시간표로 초기화하시겠습니까?')) {
      setState((prev) => ({ ...prev, timetable: defaultState.timetable }));
    }
  };

  // Todo Actions
  const handleAddTodo = (todo: Omit<TodoItem, 'id' | 'createdAt'>) => {
    const newItem: TodoItem = {
      ...todo,
      id: 't_' + Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, todos: [newItem, ...prev.todos] }));
  };

  const handleToggleTodo = (id: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  };

  const handleDeleteTodo = (id: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.filter((t) => t.id !== id),
    }));
  };

  // Contact Actions
  const handleAddContact = (contact: Omit<ContactItem, 'id' | 'createdAt'>) => {
    const newItem: ContactItem = {
      ...contact,
      id: 'c_' + Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, contacts: [newItem, ...prev.contacts] }));
  };

  const handleDeleteContact = (id: string) => {
    setState((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((c) => c.id !== id),
    }));
  };

  // Counseling Actions
  const handleAddCounseling = (counseling: Omit<CounselingItem, 'id' | 'createdAt'>) => {
    const newItem: CounselingItem = {
      ...counseling,
      id: 'cs_' + Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, counselings: [newItem, ...prev.counselings] }));
  };

  const handleDeleteCounseling = (id: string) => {
    setState((prev) => ({
      ...prev,
      counselings: prev.counselings.filter((c) => c.id !== id),
    }));
  };

  // D-Day Actions
  const handleAddDDay = (item: Omit<DDayItem, 'id'>) => {
    const newItem: DDayItem = {
      ...item,
      id: 'd_' + Date.now(),
    };
    setState((prev) => ({ ...prev, ddays: [...prev.ddays, newItem] }));
  };

  const handleDeleteDDay = (id: string) => {
    setState((prev) => ({
      ...prev,
      ddays: prev.ddays.filter((d) => d.id !== id),
    }));
  };

  // Profile Update
  const handleUpdateProfile = (newProfile: TeacherProfile) => {
    setState((prev) => ({ ...prev, profile: newProfile }));
  };

  // AI Assistant Integration Triggers
  const handleTriggerAiForCounseling = (counseling: CounselingItem) => {
    const promptText = `학생 성명: ${counseling.studentName}\n상담 유형: ${counseling.type} (${counseling.tag})\n상담 내용: ${counseling.content}\n\n위 학생 상담 기록을 바탕으로 생활기록부 행동특성 및 종합의견(행특)에 기재하기에 적절하고 정중하며 모범적인 추천 문장 3가지를 다듬어서 작성해 줘.`;
    setAiPrompt(promptText);
    setAiMode('report');
    setActiveTab('ai-assistant');
  };

  const handleTriggerAiPreset = (promptText: string, mode: 'message' | 'report' | 'quiz') => {
    setAiPrompt(promptText);
    setAiMode(mode);
    setActiveTab('ai-assistant');
  };

  // Data Export & Import
  const handleExportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eduplanner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (parsed && typeof parsed === 'object') {
          setState({
            profile: parsed.profile || defaultState.profile,
            timetable: parsed.timetable || defaultState.timetable,
            todos: parsed.todos || defaultState.todos,
            contacts: parsed.contacts || defaultState.contacts,
            counselings: parsed.counselings || defaultState.counselings,
            ddays: parsed.ddays || defaultState.ddays,
          });
          alert('데이터가 성공적으로 복구되었습니다.');
        }
      } catch (err) {
        alert('올바른 JSON 백업 파일이 아닙니다.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = () => {
    if (window.confirm('전체 데이터를 샘플 기본값으로 초기화하시겠습니까?')) {
      const reset = resetAppState();
      setState(reset);
      alert('초기화가 완료되었습니다.');
    }
  };

  const urgentTodoCount = state.todos.filter((t) => !t.done && t.priority === 'high').length;

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 flex flex-col font-sans antialiased">
      {/* Top Fixed Header */}
      <Header
        profile={state.profile}
        timetable={state.timetable}
        onOpenAi={() => setActiveTab('ai-assistant')}
        onSearchClick={() => setActiveTab('todo')}
      />

      {/* Main Layout Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          ddays={state.ddays}
          urgentTodoCount={urgentTodoCount}
        />

        {/* Center Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeTab === 'dashboard' && (
              <DashboardView
                state={state}
                setActiveTab={setActiveTab}
                onToggleTodo={handleToggleTodo}
                onAddTodo={(task, priority) =>
                  handleAddTodo({
                    task,
                    priority,
                    category: '학급경영',
                    done: false,
                  })
                }
                onAddDDay={handleAddDDay}
                onDeleteDDay={handleDeleteDDay}
                onTriggerAiForCounseling={handleTriggerAiForCounseling}
                onTriggerAiPreset={handleTriggerAiPreset}
              />
            )}

            {activeTab === 'timetable' && (
              <TimetableTab
                timetable={state.timetable}
                onSaveTimetable={handleSaveTimetable}
                onResetTimetable={handleResetTimetable}
              />
            )}

            {activeTab === 'todo' && (
              <TodoTab
                todos={state.todos}
                onAddTodo={handleAddTodo}
                onToggleTodo={handleToggleTodo}
                onDeleteTodo={handleDeleteTodo}
              />
            )}

            {activeTab === 'contacts' && (
              <ContactsTab
                contacts={state.contacts}
                onAddContact={handleAddContact}
                onDeleteContact={handleDeleteContact}
              />
            )}

            {activeTab === 'counseling' && (
              <CounselingTab
                counselings={state.counselings}
                onAddCounseling={handleAddCounseling}
                onDeleteCounseling={handleDeleteCounseling}
                onTriggerAiForCounseling={handleTriggerAiForCounseling}
              />
            )}

            {activeTab === 'ai-assistant' && (
              <AiAssistantTab
                initialPrompt={aiPrompt}
                initialMode={aiMode}
                onAddTodoFromAi={(task) =>
                  handleAddTodo({
                    task,
                    category: '학급경영',
                    priority: 'medium',
                    done: false,
                  })
                }
              />
            )}

            {activeTab === 'settings' && (
              <SettingsTab
                profile={state.profile}
                onUpdateProfile={handleUpdateProfile}
                onExportData={handleExportData}
                onImportData={handleImportData}
                onResetData={handleResetData}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
