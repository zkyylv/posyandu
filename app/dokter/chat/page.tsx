'use client';
import { useState } from 'react';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import ChatWindow from '@/components/chat/ChatWindow';
import { MOCK_DOKTER_CONVERSATIONS } from '@/constants/mockData';
import { Conversation } from '@/types';
import { MessageCircle, Search, Filter } from 'lucide-react';

export default function DokterChatPage() {
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [search, setSearch] = useState('');
  const conversations = MOCK_DOKTER_CONVERSATIONS;

  const filtered = conversations.filter(c =>
    c.parentName.toLowerCase().includes(search.toLowerCase()) ||
    c.childName.toLowerCase().includes(search.toLowerCase())
  );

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
        <TopBar title="Pesan & Telemedis" subtitle="Konsultasi dengan orang tua pasien" />
        <main className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
          {/* Conversation List */}
          <div className="w-80 border-r border-[var(--border)] flex flex-col bg-[var(--surface)]">
            <div className="p-4 border-b border-[var(--border)]">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Cari pasien atau orang tua..."
                  className="w-full pl-8 pr-3 py-2.5 border border-[var(--border)] rounded-xl text-xs bg-[var(--surface-2)] focus:outline-none focus:border-[var(--primary)] transition-colors" />
              </div>
            </div>
            <div className="px-4 py-2 flex items-center justify-between border-b border-[var(--border)]">
              <p className="text-xs font-semibold text-[var(--text-muted)]">{filtered.length} percakapan</p>
              <div className="flex items-center gap-1 text-xs text-[var(--primary)] font-semibold cursor-pointer">
                <Filter size={12} /> Filter
              </div>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[var(--border)]">
              {filtered.map(conv => (
                <button key={conv.id} onClick={() => setActiveConv(conv)}
                  className="w-full flex items-start gap-3 p-4 hover:bg-[var(--surface-2)] transition-colors text-left"
                  style={{ background: activeConv?.id === conv.id ? 'var(--primary-light)' : 'transparent' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: '#F59E0B' }}>
                    {conv.parentName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{conv.parentName}</p>
                      <span className="text-[10px] text-[var(--text-muted)] flex-shrink-0 ml-1">
                        {conv.lastMessage ? formatTime(conv.lastMessage.timestamp) : ''}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] truncate">👶 {conv.childName}</p>
                    <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5 leading-snug">
                      {conv.lastMessage?.content}
                    </p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-1">
                      {conv.unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="flex-1 flex flex-col">
            {activeConv ? (
              <ChatWindow conversation={activeConv} currentUserId="d1" currentUserRole="dokter" onBack={() => setActiveConv(null)} />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8" style={{ background: 'var(--bg)' }}>
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-5" style={{ background: 'var(--surface-2)' }}>💬</div>
                <h3 className="font-bold text-[var(--text-primary)] text-lg mb-2">Pilih Percakapan</h3>
                <p className="text-sm text-[var(--text-muted)] max-w-xs leading-relaxed">
                  Pilih percakapan dari daftar di sebelah kiri untuk mulai membalas pesan orang tua pasien.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
