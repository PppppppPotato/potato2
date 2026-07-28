import React, { useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Phone,
  Copy,
  Trash2,
  Check,
  UserCheck,
  Building,
  GraduationCap,
  Heart,
  X,
  Edit,
} from 'lucide-react';
import { ContactItem, ContactCategory } from '../../types';

interface ContactsTabProps {
  contacts: ContactItem[];
  onAddContact: (contact: Omit<ContactItem, 'id' | 'createdAt'>) => void;
  onDeleteContact: (id: string) => void;
}

export const ContactsTab: React.FC<ContactsTabProps> = ({
  contacts,
  onAddContact,
  onDeleteContact,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ContactCategory>('학생');
  const [studentRelation, setStudentRelation] = useState('');
  const [gradeInfo, setGradeInfo] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');

  const categories: ContactCategory[] = [
    '학생',
    '학부모',
    '동료교사',
    '학교행정',
    '기타',
  ];

  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    onAddContact({
      name: name.trim(),
      category,
      studentRelation: studentRelation.trim() || undefined,
      gradeInfo: gradeInfo.trim() || undefined,
      phone: phone.trim(),
      note: note.trim() || undefined,
    });

    setName('');
    setStudentRelation('');
    setGradeInfo('');
    setPhone('');
    setNote('');
    setIsModalOpen(false);
  };

  const handleCopyPhone = (id: string, phoneNum: string) => {
    navigator.clipboard.writeText(phoneNum);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter Contacts
  const filteredContacts = contacts.filter((c) => {
    const term = searchQuery.toLowerCase();
    const matchesSearch =
      c.name.toLowerCase().includes(term) ||
      c.phone.includes(term) ||
      (c.studentRelation && c.studentRelation.toLowerCase().includes(term)) ||
      (c.note && c.note.toLowerCase().includes(term));

    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategoryBadge = (cat: ContactCategory) => {
    switch (cat) {
      case '학생':
        return (
          <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold border border-blue-200">
            학생
          </span>
        );
      case '학부모':
        return (
          <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 text-[10px] font-bold border border-purple-200">
            학부모
          </span>
        );
      case '동료교사':
        return (
          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
            동료교사
          </span>
        );
      case '학교행정':
        return (
          <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold border border-amber-200">
            학교행정
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold border border-slate-200">
            기타
          </span>
        );
    }
  };

  return (
    <div id="contacts-tab" className="space-y-6">
      {/* Header & Primary Actions */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              연락처 및 주소록 관리
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            학생, 학부모, 동료 교사 및 행정실 연락처를 안전하게 기록하고 실시간 검색하세요.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ 새 연락처 추가</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="이름, 전화번호, 학생 관계 또는 메모 검색..."
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
              selectedCategory === 'all'
                ? 'bg-purple-600 text-white border-purple-600 font-bold'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            전체 ({contacts.length})
          </button>
          {categories.map((cat) => {
            const count = contacts.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white border-purple-600 font-bold'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredContacts.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
            <Users className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="font-semibold text-slate-700 text-sm">검색 결과가 없습니다.</p>
            <p className="text-xs text-slate-400 mt-1">상단의 [+ 새 연락처 추가] 버튼으로 등록해 보세요.</p>
          </div>
        ) : (
          filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-xs hover:border-purple-300 transition flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 font-black text-sm flex items-center justify-center shrink-0">
                      {contact.name.slice(0, 1)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                        <span>{contact.name}</span>
                        {getCategoryBadge(contact.category)}
                      </div>
                      {contact.gradeInfo && (
                        <div className="text-[11px] text-slate-500 font-medium">
                          {contact.gradeInfo}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteContact(contact.id)}
                    className="text-slate-300 hover:text-rose-500 transition p-1"
                    title="연락처 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {contact.studentRelation && (
                  <div className="text-xs text-purple-700 font-semibold bg-purple-50/60 px-2.5 py-1 rounded-lg border border-purple-100 mb-2">
                    👨‍👩‍👧 {contact.studentRelation}
                  </div>
                )}

                {/* Phone number row */}
                <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 mb-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-800">
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                    <span>{contact.phone}</span>
                  </div>

                  <button
                    onClick={() => handleCopyPhone(contact.id, contact.phone)}
                    className="px-2 py-1 bg-white hover:bg-slate-100 text-slate-700 text-[10px] font-bold rounded-md border border-slate-200 transition flex items-center gap-1"
                  >
                    {copiedId === contact.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>복사</span>
                      </>
                    )}
                  </button>
                </div>

                {contact.note && (
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-2 rounded-lg">
                    📝 {contact.note}
                  </p>
                )}
              </div>

              <div className="text-[10px] text-slate-400 font-mono text-right pt-2 border-t border-slate-100">
                등록일: {contact.createdAt}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Add Contact */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900">새 연락처 추가</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateContact} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    이름 *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="예: 김민수"
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    구분 *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ContactCategory)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  전화번호 *
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="예: 010-1234-5678"
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              {category === '학부모' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    학생과의 관계
                  </label>
                  <input
                    type="text"
                    value={studentRelation}
                    onChange={(e) => setStudentRelation(e.target.value)}
                    placeholder="예: 김민수 학생 어머니"
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
              )}

              {category === '학생' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    학번 / 학급 정보
                  </label>
                  <input
                    type="text"
                    value={gradeInfo}
                    onChange={(e) => setGradeInfo(e.target.value)}
                    placeholder="예: 3학년 1반 12번"
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  메모 / 비고
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="예: 상담 가능 시간, 특이사항"
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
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
                  className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs rounded-xl transition"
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
