'use client';
import { useState } from 'react';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import ChatWindow from '@/components/chat/ChatWindow';
import { MOCK_CONVERSATIONS, MOCK_DOCTORS } from '@/constants/mockData';
import { Conversation } from '@/types';
import { MessageCircle, Plus, Clock, CheckCheck, Star, X } from 'lucide-react';

function NewConsultModal({ onClose, onStart }: { onClose: () => void; onStart: (doctorId: string, childId: string) => void }) {
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedChild, setSelectedChild] = useState('');
  const [topic, setTopic] = useState('');

  const myChildren = [
    { id: '1', name: 'Ahmad Rizky Pratama', age: 16 },
    { id: '6', name: 'Naila Rizky Amelia', age: 37 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(15,33,55,0.5)', backdropFilter: 'blur(4px)' }}>
      <div className="card w-full max-w-md animate-bounce-in">
        <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
          <h3 className="font-bold text-[var(--text-primary)]">Mulai Konsultasi Baru</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
            <X size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>
        <div className="p-5 space-y-5">
          {/* Pilih Anak */}
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">Untuk Anak</label>
            <div className="flex gap-2">
              {myChildren.map(c => (
                <button key={c.id} onClick={() => setSelectedChild(c.id)}
                  className="flex-1 p-3 rounded-xl border-2 text-center transition-all"
                  style={{ borderColor: selectedChild === c.id ? 'var(--primary)' : 'var(--border)', background: selectedChild === c.id ? 'var(--primary-light)' : 'var(--surface)' }}>
                  <p className="text-lg mb-1">👶</p>
                  <p className="text-xs font-semibold text-[var(--text-primary)] truncate">{c.name.split(' ')[0]}</p>
                  <p className="text-xs text-[var(--text-muted)]">{c.age} bulan</p>
                </button>
              ))}
            </div>
          </div>

          {/* Pilih Dokter */}
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">Pilih Dokter</label>
            <div className="space-y-2">
              {MOCK_DOCTORS.map(d => (
                <button key={d.id} onClick={() => d.available && setSelectedDoctor(d.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all"
                  style={{
                    borderColor: selectedDoctor === d.id ? 'var(--primary)' : 'var(--border)',
                    background: selectedDoctor === d.id ? 'var(--primary-light)' : 'var(--surface)',
                    opacity: d.available ? 1 : 0.5,
                    cursor: d.available ? 'pointer' : 'not-allowed',
                  }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: 'var(--primary)' }}>
                    {d.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{d.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{d.spesialis}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="flex items-center gap-1 justify-end">
                      <Star size={10} className="text-amber-400" fill="currentColor" />
                      <span className="text-xs font-semibold">{d.rating}</span>
                    </div>
                    <span className="text-[10px]" style={{ color: d.available ? '#10B981' : '#EF4444' }}>
                      {d.available ? '● Online' : '● Offline'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Topik */}
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Topik Konsultasi</label>
            <select value={topic} onChange={e => setTopic(e.target.value)}
              className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors">
              <option value="">Pilih topik</option>
              <option>Tumbuh kembang & nutrisi</option>
              <option>Nafsu makan menurun</option>
              <option>Panduan MPASI</option>
              <option>Suplemen & vitamin</option>
              <option>Lainnya</option>
            </select>
          </div>

          <button onClick={() => onStart(selectedDoctor, selectedChild)}
            disabled={!selectedDoctor || !selectedChild || !topic}
            className="btn-primary w-full py-3 text-sm disabled:opacity-40">
            Mulai Konsultasi
          </button>
        </div>
      </div>
    </div>
  );
}

export default function OrangtuaChatPage() {
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const conversations = MOCK_CONVERSATIONS;

  const handleStartNew = (doctorId: string, childId: string) => {
    setShowNewModal(false);
    // In real app: create conversation via API
    const newConv = conversations[0]; // Demo: use existing
    setActiveConv(newConv);
  };

  const formatTime = (ts: string) => {
    const d = new Date(ts);
    const now = new Date();
    const diff = Math.floor((now.getTime() - d.getTime()) / 86400000);
    if (diff === 0) return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    if (diff === 1) return 'Kemarin';
    return `${diff} hari lalu`;
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Telemedis" subtitle="Konsultasi langsung dengan dokter" />
        <main className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>

          {/* Conversation list */}
          <div className="w-80 border-r border-[var(--border)] flex flex-col bg-[var(--surface)]">
            <div className="p-4 border-b border-[var(--border)]">
              <button onClick={() => setShowNewModal(true)}
                className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2">
                <Plus size={16} /> Konsultasi Baru
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.length === 0 ? (
                <div className="text-center py-12 px-6">
                  <MessageCircle size={40} className="mx-auto text-[var(--text-muted)] mb-3" />
                  <p className="text-sm text-[var(--text-muted)]">Belum ada konsultasi aktif</p>
                </div>
              ) : (
                conversations.map(conv => (
                  <button key={conv.id} onClick={() => setActiveConv(conv)}
                    className="w-full flex items-center gap-3 p-4 border-b border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors text-left"
                    style={{ background: activeConv?.id === conv.id ? 'var(--primary-light)' : 'transparent' }}>
                    <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: 'var(--primary)' }}>
                      {conv.dokterName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{conv.dokterName}</p>
                        <span className="text-[10px] text-[var(--text-muted)] flex-shrink-0 ml-2">
                          {conv.lastMessage ? formatTime(conv.lastMessage.timestamp) : ''}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate">👶 {conv.childName}</p>
                      <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                        {conv.lastMessage?.content}
                      </p>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[var(--primary)] text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Chat window */}
          <div className="flex-1 flex flex-col">
            {activeConv ? (
              <ChatWindow
                conversation={activeConv}
                currentUserId="o1"
                currentUserRole="orangtua"
                onBack={() => setActiveConv(null)}
              />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8"
                style={{ background: 'var(--bg)' }}>
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-5"
                  style={{ background: 'var(--surface-2)' }}>💬</div>
                <h3 className="font-bold text-[var(--text-primary)] text-lg mb-2">Pilih Percakapan</h3>
                <p className="text-sm text-[var(--text-muted)] max-w-xs leading-relaxed mb-5">
                  Pilih percakapan yang sudah ada di sebelah kiri, atau mulai konsultasi baru dengan dokter.
                </p>
                <button onClick={() => setShowNewModal(true)} className="btn-primary px-6 py-3 text-sm flex items-center gap-2">
                  <Plus size={16} /> Mulai Konsultasi
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
      {showNewModal && <NewConsultModal onClose={() => setShowNewModal(false)} onStart={handleStartNew} />}
    </div>
  );
}
