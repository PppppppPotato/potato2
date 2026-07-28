import { AppState, TimetableGrid } from '../types';

export const defaultSubjects = [
  { name: '국어', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  { name: '수학', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { name: '영어', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  { name: '사회', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  { name: '과학', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { name: '체육', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
  { name: '음악', color: 'bg-pink-100 text-pink-800 border-pink-200' },
  { name: '미술', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  { name: '창체', color: 'bg-teal-100 text-teal-800 border-teal-200' },
  { name: '자율', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { name: '동아리', color: 'bg-violet-100 text-violet-800 border-violet-200' },
  { name: '도덕', color: 'bg-stone-100 text-stone-800 border-stone-200' },
];

const initialTimetable: TimetableGrid = [
  // 1교시 (09:00 - 09:40)
  [
    { subject: '국어', room: '3-1교실', color: 'bg-rose-100 text-rose-800 border-rose-200' },
    { subject: '수학', room: '3-1교실', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { subject: '영어', room: '영어실', color: 'bg-purple-100 text-purple-800 border-purple-200' },
    { subject: '국어', room: '3-1교실', color: 'bg-rose-100 text-rose-800 border-rose-200' },
    { subject: '체육', room: '강당', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
  ],
  // 2교시 (09:50 - 10:30)
  [
    { subject: '수학', room: '3-1교실', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { subject: '사회', room: '3-1교실', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    { subject: '과학', room: '과학실', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    { subject: '수학', room: '3-1교실', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { subject: '국어', room: '3-1교실', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  ],
  // 3교시 (10:40 - 11:20)
  [
    { subject: '사회', room: '3-1교실', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    { subject: '국어', room: '3-1교실', color: 'bg-rose-100 text-rose-800 border-rose-200' },
    { subject: '음악', room: '음악실', color: 'bg-pink-100 text-pink-800 border-pink-200' },
    { subject: '과학', room: '과학실', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    { subject: '영어', room: '영어실', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  ],
  // 4교시 (11:30 - 12:10)
  [
    { subject: '과학', room: '과학실', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    { subject: '체육', room: '운동장', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
    { subject: '미술', room: '미술실', color: 'bg-orange-100 text-orange-800 border-orange-200' },
    { subject: '사회', room: '3-1교실', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    { subject: '창체', room: '3-1교실', color: 'bg-teal-100 text-teal-800 border-teal-200' },
  ],
  // 5교시 (13:10 - 13:50)
  [
    { subject: '영어', room: '영어실', color: 'bg-purple-100 text-purple-800 border-purple-200' },
    { subject: '음악', room: '음악실', color: 'bg-pink-100 text-pink-800 border-pink-200' },
    { subject: '미술', room: '미술실', color: 'bg-orange-100 text-orange-800 border-orange-200' },
    { subject: '도덕', room: '3-1교실', color: 'bg-stone-100 text-stone-800 border-stone-200' },
    { subject: '동아리', room: '각실', color: 'bg-violet-100 text-violet-800 border-violet-200' },
  ],
  // 6교시 (14:00 - 14:40)
  [
    { subject: '자율', room: '3-1교실', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
    { subject: '미술', room: '미술실', color: 'bg-orange-100 text-orange-800 border-orange-200' },
    { subject: '국어', room: '3-1교실', color: 'bg-rose-100 text-rose-800 border-rose-200' },
    { subject: '창체', room: '3-1교실', color: 'bg-teal-100 text-teal-800 border-teal-200' },
    { subject: '동아리', room: '각실', color: 'bg-violet-100 text-violet-800 border-violet-200' },
  ],
  // 7교시 (14:50 - 15:30)
  [
    { subject: '', room: '', color: '' },
    { subject: '', room: '', color: '' },
    { subject: '자율', room: '3-1교실', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
    { subject: '', room: '', color: '' },
    { subject: '', room: '', color: '' },
  ],
];

export const defaultState: AppState = {
  profile: {
    name: '김지훈',
    schoolName: '대한초등학교',
    gradeClass: '3학년 1반 담임',
    subject: '담임 (전과목)',
  },
  timetable: initialTimetable,
  ddays: [
    { id: 'd1', title: '여름방학식', targetDate: '2026-08-14', category: '시학/방학' },
    { id: 'd2', title: '학부모 상담주간', targetDate: '2026-08-05', category: '행사/업무' },
    { id: 'd3', title: '1학기 생기부 마감', targetDate: '2026-08-10', category: '시험/평가' },
  ],
  todos: [
    {
      id: 't1',
      task: '체험학습 참가 동의서 수거 및 확인',
      category: '학급경영',
      priority: 'high',
      dueDate: '2026-07-29',
      done: false,
      createdAt: '2026-07-27',
    },
    {
      id: 't2',
      task: 'NEIS 생활기록부 행동특성 1차 점검',
      category: '평가/성적',
      priority: 'high',
      dueDate: '2026-07-31',
      done: false,
      createdAt: '2026-07-27',
    },
    {
      id: 't3',
      task: '수학 4단원 단원평가 채점 및 기록',
      category: '수업준비',
      priority: 'medium',
      dueDate: '2026-08-01',
      done: true,
      createdAt: '2026-07-26',
    },
    {
      id: 't4',
      task: '학급 통신문 발송 (8월 일정 안내)',
      category: '행정업무',
      priority: 'medium',
      dueDate: '2026-08-02',
      done: false,
      createdAt: '2026-07-27',
    },
    {
      id: 't5',
      task: '교사 자율연수 이수증 제출',
      category: '개인',
      priority: 'low',
      dueDate: '2026-08-10',
      done: false,
      createdAt: '2026-07-25',
    },
  ],
  contacts: [
    {
      id: 'c1',
      name: '김민수',
      category: '학생',
      gradeInfo: '3학년 1반 12번',
      phone: '010-1234-5678',
      note: '학급 반장, 수학에 관심 많음',
      createdAt: '2026-07-20',
    },
    {
      id: 'c2',
      name: '김민수 학부모',
      category: '학부모',
      studentRelation: '김민수 학생 어머니',
      phone: '010-9876-5432',
      note: '상담 요청시 오후 4시 이후 연락 선호',
      createdAt: '2026-07-20',
    },
    {
      id: 'c3',
      name: '이서연',
      category: '학생',
      gradeInfo: '3학년 1반 18번',
      phone: '010-3333-4444',
      note: '미술 동아리 활동, 교우관계 양호',
      createdAt: '2026-07-21',
    },
    {
      id: 'c4',
      name: '박진우 선생님',
      category: '동료교사',
      gradeInfo: '3학년 2반 담임',
      phone: '010-5555-6666',
      note: '3학년 부장 선생님',
      createdAt: '2026-07-15',
    },
    {
      id: 'c5',
      name: '행정실 (물품요청)',
      category: '학교행정',
      phone: '02-123-4567',
      note: '교구 및 분필, 소모품 신청 전용',
      createdAt: '2026-07-10',
    },
  ],
  counselings: [
    {
      id: 'cs1',
      studentName: '김민수',
      date: '2026-07-25',
      type: '학생상담',
      tag: '학업/진로',
      content:
        '최근 수학 경시대회 준비로 인한 스트레스를 호소함. 문제 풀이 양을 조절하고 흥미 위주의 과제를 제시하기로 협의함. 차분하고 책임감이 뛰어난 편임.',
      followUp: '다음 주 진행상황 체크 및 격려',
      createdAt: '2026-07-25',
    },
    {
      id: 'cs2',
      studentName: '이서연',
      date: '2026-07-22',
      type: '학부모상담',
      tag: '교우관계',
      content:
        '학부모님과 전화 상담 진행. 학급 내 친구 모임에서 소외감을 느낀 적이 있다고 하셔서 모둠 구성 시 배려가 필요한 친구들과 배치하기로 약속함.',
      followUp: '모둠 활동 관찰 및 긍정적 교우관계 유도',
      createdAt: '2026-07-22',
    },
  ],
};
