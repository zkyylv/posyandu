'use client';
import { useState, useRef, useEffect } from 'react';
import { ChatMessage, Conversation } from '@/types';
import { Send, Paperclip, Phone, Video, Info, ArrowLeft, CheckCheck } from 'lucide-react';
import { MOCK_MESSAGES } from '@/constants/mockData';

interface ChatWindowProps {
  conversation: Conversation;
  currentUserId: string;
  currentUserRole: 'orangtua' | 'dokter';
  onBack?: () => void;
}

function MessageBubble({ msg, isMine }: { msg: ChatMessage; isMine: boolean }) {
  const time = new Date(msg.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  if (msg.type === 'system') {
    return (
      <div className="flex justify-center my-4">
        <span className="text-xs text-[var(--text-muted)] px-3 py-1.5 rounded-full" style={{ background: 'var(--surface-2)' }}>
          {msg.content}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex gap-2.5 mb-4 ${isMine ? 'flex-row-reverse' : ''}`}>
      {!isMine && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 self-end"
          style={{ background: 'var(--primary)' }}>
          {msg.senderName.charAt(0)}
        </div>
      )}
      <div className={`max-w-[72%] ${isMine ? 'items-end' : 'items-start'} flex flex-col`}>
        {!isMine && (
          <p className="text-xs text-[var(--text-muted)] mb-1 ml-1">{msg.senderName}</p>
        )}
        <div className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
          style={{
            background: isMine ? 'var(--primary)' : 'var(--surface)',
            color: isMine ? 'white' : 'var(--text-primary)',
            borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
            border: isMine ? 'none' : '1px solid var(--border)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}>
          {msg.content}
        </div>
        <div className={`flex items-center gap-1 mt-1 ${isMine ? 'flex-row-reverse' : ''}`}>
          <span className="text-[10px] text-[var(--text-muted)]">{time}</span>
          {isMine && <CheckCheck size={12} className="text-blue-400" />}
        </div>
      </div>
    </div>
  );
}

export default function ChatWindow({ conversation, currentUserId, currentUserRole, onBack }: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES[conversation.id] || []);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || sending) return;
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`, conversationId: conversation.id,
      senderId: currentUserId, senderName: currentUserRole === 'orangtua' ? 'Budi Santoso' : 'dr. Sari Indah, Sp.A',
      senderRole: currentUserRole, content: input.trim(),
      type: 'text', timestamp: new Date().toISOString(), read: false,
    };
    setMessages(m => [...m, newMsg]);
    setInput('');
    setSending(true);

    // Simulate doctor/parent reply
    await new Promise(r => setTimeout(r, 1500));
    const replyMsg: ChatMessage = {
      id: `msg_reply_${Date.now()}`, conversationId: conversation.id,
      senderId: currentUserRole === 'orangtua' ? conversation.dokterId : conversation.parentId,
      senderName: currentUserRole === 'orangtua' ? conversation.dokterName : conversation.parentName,
      senderRole: currentUserRole === 'orangtua' ? 'dokter' : 'orangtua',
      content: currentUserRole === 'orangtua'
        ? 'Terima kasih informasinya. Saya akan analisis lebih lanjut dan memberikan rekomendasi segera.'
        : 'Baik dok, terima kasih atas penjelasannya. Akan kami coba segera.',
      type: 'text', timestamp: new Date().toISOString(), read: true,
    };
    setMessages(m => [...m, replyMsg]);
    setSending(false);
  };

  const otherName = currentUserRole === 'orangtua' ? conversation.dokterName : conversation.parentName;
  const otherSub = currentUserRole === 'orangtua'
    ? conversation.dokterSpesialis
    : `Terkait: ${conversation.childName}`;

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[var(--border)] bg-[var(--surface)]">
        {onBack && (
          <button onClick={onBack} className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors lg:hidden">
            <ArrowLeft size={18} className="text-[var(--text-secondary)]" />
          </button>
        )}
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
          style={{ background: currentUserRole === 'orangtua' ? 'var(--primary)' : '#F59E0B' }}>
          {otherName.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{otherName}</p>
          <p className="text-xs text-[var(--text-muted)]">{otherSub}</p>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-green-600 font-medium mr-2">Online</span>
          <button className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
            <Phone size={16} className="text-[var(--text-secondary)]" />
          </button>
          <button className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
            <Video size={16} className="text-[var(--text-secondary)]" />
          </button>
          <button className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
            <Info size={16} className="text-[var(--text-secondary)]" />
          </button>
        </div>
      </div>

      {/* Child info banner */}
      <div className="px-4 py-2 text-xs flex items-center gap-2 border-b border-[var(--border)]"
        style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
        <span>👶</span>
        <span>Konsultasi terkait: <strong>{conversation.childName}</strong></span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4" style={{ background: 'var(--bg)' }}>
        {messages.map(msg => (
          <MessageBubble key={msg.id} msg={msg} isMine={msg.senderId === currentUserId} />
        ))}
        {sending && (
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] ml-10 mb-4">
            <div className="flex gap-1">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <span>membalas...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="flex gap-2 items-end">
          <button className="p-2.5 rounded-xl hover:bg-[var(--surface-2)] transition-colors flex-shrink-0">
            <Paperclip size={18} className="text-[var(--text-muted)]" />
          </button>
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Ketik pesan... (Enter untuk kirim)"
              rows={1}
              className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-colors resize-none max-h-32"
              style={{ lineHeight: '1.5' }}
            />
          </div>
          <button onClick={handleSend} disabled={!input.trim() || sending}
            className="p-2.5 rounded-xl flex-shrink-0 transition-all disabled:opacity-40 hover:scale-105"
            style={{ background: 'var(--primary)' }}>
            <Send size={18} className="text-white" />
          </button>
        </div>
        <p className="text-[10px] text-[var(--text-muted)] mt-1.5 text-center">
          Pesan ini bersifat konsultatif. Untuk kedaruratan, segera hubungi 119.
        </p>
      </div>
    </div>
  );
}
