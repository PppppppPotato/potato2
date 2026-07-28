export type TabType =
  | 'dashboard'
  | 'timetable'
  | 'todo'
  | 'contacts'
  | 'counseling'
  | 'ai-assistant'
  | 'settings';

export interface TeacherProfile {
  name: string;
  schoolName: string;
  gradeClass: string;
  subject: string;
}

export interface TimetableCell {
  subject: string;
  room?: string;
  teacher?: string;
  color?: string;
  note?: string;
}

// 7 periods x 5 days (Mon, Tue, Wed, Thu, Fri)
export type TimetableGrid = TimetableCell[][];

export type TodoPriority = 'high' | 'medium' | 'low';
export type TodoCategory = '학급경영' | '행정업무' | '수업준비' | '평가/성적' | '개인';

export interface TodoItem {
  id: string;
  task: string;
  category: TodoCategory;
  priority: TodoPriority;
  dueDate?: string;
  done: boolean;
  createdAt: string;
}

export type ContactCategory = '학생' | '학부모' | '동료교사' | '학교행정' | '기타';

export interface ContactItem {
  id: string;
  name: string;
  category: ContactCategory;
  studentRelation?: string; // e.g. "김민수 학생의 학부모"
  phone: string;
  gradeInfo?: string; // e.g. "3-1반 12번"
  note?: string;
  createdAt: string;
}

export type CounselingType = '학생상담' | '학부모상담';
export type CounselingTag =
  | '교우관계'
  | '학업/진로'
  | '가정/생활'
  | '행동특성'
  | '건강/안전'
  | '기타';

export interface CounselingItem {
  id: string;
  studentName: string;
  date: string;
  type: CounselingType;
  tag: CounselingTag;
  content: string;
  followUp?: string;
  createdAt: string;
}

export interface DDayItem {
  id: string;
  title: string;
  targetDate: string;
  category: '시학/방학' | '시험/평가' | '행사/업무' | '기타';
}

export interface AppState {
  profile: TeacherProfile;
  timetable: TimetableGrid;
  todos: TodoItem[];
  contacts: ContactItem[];
  counselings: CounselingItem[];
  ddays: DDayItem[];
}
