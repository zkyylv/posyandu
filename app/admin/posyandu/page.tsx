'use client';
import { useState, useEffect, useCallback } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { useAuth } from '@/hooks/useAuth';
import { adminApi } from '@/lib/api';
import { SkeletonTable } from '@/components/ui/SkeletonLoader';
import { Plus, RefreshCw, Search, MapPin, X, Loader2, CheckCircle2 } from 'lucide-react';

interface Posyandu {
  id: string;
  name: string;
  rw: string;
  kelurahan: string;
  kecamatan: string;
  kaderCount: number;
  balitaCount: number;
  status: 'aktif' | 'nonaktif';
}

function AddModal({ onClose, onSuccess, token }: { onClose: () => void; onSuccess: () => void; token: string }) {
  const [form, setForm] = useState({ name: '', rw: '', kelurahan: '', kecamatan: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const upd = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));
  const input = "w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20 transition-colors";

  const handleSubmit = async () => {
    if (!form.name || !form.rw || !form.kelurahan) { setError('Nama, RW, dan Kelurahan wajib diisi'); return; }
    setError(''); setLoading(true);
    const res = await adminApi.createPosyandu(token, form);
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(15,33,55,0.5)', backdropFilter: 'blur(4px)' }}>
      <div className="card w-full max-w-md animate-bounce-in">
        <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
          <h3 className="font-bold text-[var(--text-primary)]">Tambah Posyandu Baru</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
            <X size={16} className="text-[var(--text-secondary)]" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Nama Posyandu <span className="text-red-500">*</span></label>
            <input value={form.name} onChange={e => upd('name', e.target.value)} placeholder="Cth: Posyandu Melati" className={input} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">RW <span className="text-red-500">*</span></label>
              <select value={form.rw} onChange={e => upd('rw', e.target.value)} className={input}>
                <option value="">Pilih RW</option>
                {Array.from({length:12},(_,i)=>`RW ${String(i+1).padStart(2,'0')}`).map(r=><option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Kelurahan <span className="text-red-500">*</span></label>
              <input value={form.kelurahan} onChange={e => upd('kelurahan', e.target.value)} placeholder="Nama kelurahan" className={input} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Kecamatan</label>
            <select value={form.kecamatan} onChange={e => upd('kecamatan', e.target.value)} className={input}>
              <option value="">Pilih kecamatan</option>
              {['Rumbai','Rumbai Pesisir','Tenayan Raya','Bukit Raya','Marpoyan Damai','Sail','Lima Puluh','Senapelan','Sukajadi','Payung Sekaki','Tampan','Pekanbaru Kota'].map(k=>(
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
          {error && <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl">⚠️ {error}</p>}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-2)] transition-colors">
              Batal
            </button>
            <button onClick={handleSubmit} disabled={loading}
              className="flex-1 py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' }}>
              {loading ? <><Loader2 size={15} className="animate-spin"/>Menyimpan...</> : <>✓ Simpan</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPosyanduPage() {
  const { token } = useAuth();
  const [list, setList] = useState<Posyandu[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    const res = await adminApi.getPosyanduList(token);
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    setList((res.data as Posyandu[]) ?? []);
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const filtered = list.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.rw.toLowerCase().includes(search.toLowerCase()) ||
    p.kelurahan?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-[var(--border)] flex items-center justify-between px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)]">Data Posyandu</h1>
            <p className="text-xs text-[var(--text-muted)]">{list.length} posyandu terdaftar</p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-5 py-2.5 text-sm rounded-xl text-white font-semibold transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', boxShadow: '0 4px 12px rgba(139,92,246,0.3)' }}>
            <Plus size={16} /> Tambah Posyandu
          </button>
        </header>

        <main className="flex-1 p-8">
          <div className="flex gap-3 mb-5 animate-fade-up">
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Cari posyandu atau RW..."
                className="w-full pl-10 pr-4 py-2.5 border border-[var(--border)] rounded-xl text-sm bg-[var(--surface)] focus:outline-none focus:border-[#8B5CF6] transition-colors" />
            </div>
            <button onClick={load} className="p-2.5 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors">
              <RefreshCw size={16} className="text-[var(--text-secondary)]" />
            </button>
          </div>

          <div className="card overflow-hidden animate-fade-up stagger-2">
            <div className="grid grid-cols-12 px-6 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider border-b border-[var(--border)]"
              style={{ background: 'var(--surface-2)' }}>
              <div className="col-span-4">Nama Posyandu</div>
              <div className="col-span-2">Wilayah</div>
              <div className="col-span-2">Kelurahan</div>
              <div className="col-span-1 text-center">Kader</div>
              <div className="col-span-1 text-center">Balita</div>
              <div className="col-span-2 text-center">Status</div>
            </div>

            {loading ? (
              <div className="p-6"><SkeletonTable rows={5} /></div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-red-500 text-sm mb-3">⚠️ {error}</p>
                <button onClick={load} className="px-5 py-2 text-sm rounded-xl text-white font-semibold" style={{ background: 'var(--primary)' }}>Coba Lagi</button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <MapPin size={36} className="mx-auto text-[var(--text-muted)] mb-3" />
                <p className="font-semibold text-[var(--text-primary)] mb-1">
                  {search ? `Tidak ada hasil untuk "${search}"` : 'Belum ada posyandu terdaftar'}
                </p>
                <button onClick={() => setShowAdd(true)}
                  className="mt-4 px-5 py-2 text-sm rounded-xl text-white font-semibold"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' }}>
                  + Tambah Posyandu
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {filtered.map((p, i) => (
                  <div key={p.id}
                    className={`grid grid-cols-12 px-6 py-4 items-center hover:bg-[var(--surface-2)] transition-colors animate-fade-up stagger-${Math.min(i+1,5)}`}>
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                        style={{ background: '#F5F3FF' }}>🏥</div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{p.name}</p>
                    </div>
                    <div className="col-span-2">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={{ background: '#EFF6FF', color: '#1E40AF' }}>{p.rw}</span>
                    </div>
                    <div className="col-span-2 text-sm text-[var(--text-secondary)]">{p.kelurahan || '—'}</div>
                    <div className="col-span-1 text-center">
                      <p className="text-sm font-bold text-[var(--text-primary)]">{p.kaderCount ?? 0}</p>
                    </div>
                    <div className="col-span-1 text-center">
                      <p className="text-sm font-bold text-[var(--text-primary)]">{p.balitaCount ?? 0}</p>
                    </div>
                    <div className="col-span-2 flex justify-center">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 ${p.status === 'aktif' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${p.status === 'aktif' ? 'bg-green-500' : 'bg-gray-400'}`} />
                        {p.status === 'aktif' ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      {showAdd && <AddModal onClose={() => setShowAdd(false)} onSuccess={load} token={token!} />}
    </div>
  );
}
