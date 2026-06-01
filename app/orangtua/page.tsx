'use client';
import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import KMSChart from '@/components/charts/KMSChart';
import { MOCK_CHILDREN, MOCK_MEAL_PLAN, MOCK_GROWTH_DATA, MY_CHILDREN_IDS } from '@/constants/mockData';
import { Child, Recipe } from '@/types';
import { Download, TrendingUp, UtensilsCrossed, ChevronDown, ChevronUp, CheckCircle2, Loader2, Plus, MessageCircle, ChevronRight, Baby } from 'lucide-react';

const myChildren = MOCK_CHILDREN.filter(c => MY_CHILDREN_IDS.includes(c.id));

function RecipeCard({ recipe, meal, icon }: { recipe: Recipe; meal: string; icon: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[var(--border)] rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 hover:bg-[var(--surface-2)] transition-colors">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: 'var(--surface-2)' }}>
          {icon}
        </div>
        <div className="flex-1 text-left">
          <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-0.5">{meal}</p>
          <p className="font-semibold text-[var(--text-primary)]">{recipe.name}</p>
          <div className="flex gap-3 mt-1">
            <span className="text-xs text-[var(--text-muted)]">⏱ {recipe.cookTime} mnt</span>
            <span className="text-xs text-[var(--text-muted)]">🔥 {recipe.nutritionInfo.calories} kkal</span>
            <span className="text-xs text-[var(--text-muted)]">💪 {recipe.nutritionInfo.protein}g protein</span>
          </div>
        </div>
        {open ? <ChevronUp size={18} className="text-[var(--text-muted)] flex-shrink-0" /> : <ChevronDown size={18} className="text-[var(--text-muted)] flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-[var(--border)] animate-fade-in">
          <div className="pt-4 grid grid-cols-2 gap-5">
            <div>
              <p className="text-xs font-bold text-[var(--text-secondary)] mb-3 uppercase tracking-wide">Bahan-bahan</p>
              <div className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                    <span className="text-sm text-[var(--text-primary)]">{ing.name}</span>
                    <span className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>{ing.amount} {ing.unit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-[var(--text-secondary)] mb-3 uppercase tracking-wide">Cara Masak</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">{recipe.instructions}</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Protein', value: `${recipe.nutritionInfo.protein}g`, color: '#3B82F6' },
                  { label: 'Karbo', value: `${recipe.nutritionInfo.carbs}g`, color: '#F59E0B' },
                  { label: 'Lemak', value: `${recipe.nutritionInfo.fat}g`, color: '#10B981' },
                  { label: 'Kalori', value: `${recipe.nutritionInfo.calories}`, color: '#EF4444' },
                ].map(n => (
                  <div key={n.label} className="p-2 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                    <p className="text-xs font-bold" style={{ color: n.color }}>{n.value}</p>
                    <p className="text-xs text-[var(--text-muted)]">{n.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ChildSelector({ children, selected, onSelect }: { children: Child[]; selected: Child; onSelect: (c: Child) => void }) {
  return (
    <div className="flex gap-3 mb-6">
      {children.map(c => (
        <button key={c.id} onClick={() => onSelect(c)}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all"
          style={{
            borderColor: selected.id === c.id ? 'var(--primary)' : 'var(--border)',
            background: selected.id === c.id ? 'var(--primary-light)' : 'var(--surface)',
            boxShadow: selected.id === c.id ? '0 4px 14px rgba(27,108,168,0.15)' : 'none',
          }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: selected.id === c.id ? 'white' : 'var(--surface-2)' }}>
            {c.gender === 'L' ? '👦' : '👧'}
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-[var(--text-primary)]">{c.name.split(' ')[0]}</p>
            <p className="text-xs text-[var(--text-muted)]">{c.age} bulan</p>
          </div>
          {selected.id === c.id && <StatusBadge status={c.status} size="sm" />}
        </button>
      ))}
      <Link href="/orangtua/tambah-anak">
        <button className="flex items-center gap-2 px-4 py-3 rounded-2xl border-2 border-dashed transition-all hover:bg-[var(--surface-2)]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
          <Plus size={16} />
          <span className="text-xs font-semibold">Tambah Anak</span>
        </button>
      </Link>
    </div>
  );
}

export default function OrangtuaPage() {
  const [activeTab, setActiveTab] = useState<'grafik' | 'panduan'>('grafik');
  const [selectedChild, setSelectedChild] = useState<Child>(myChildren[0]);
  const [downloading, setDownloading] = useState(false);
  const mealPlan = MOCK_MEAL_PLAN;

  const handleDownload = async () => {
    setDownloading(true);
    await new Promise(r => setTimeout(r, 2000));
    setDownloading(false);
    alert('Rapor PDF berhasil diunduh! (demo)');
  };

  const tabs = [
    { id: 'grafik' as const, label: 'Grafik Tumbuh', icon: TrendingUp },
    { id: 'panduan' as const, label: 'Panduan Makan', icon: UtensilsCrossed },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Beranda Anakku"
          actions={
            <Link href="/orangtua/chat">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                style={{ background: 'var(--primary)', color: 'white', boxShadow: '0 2px 8px rgba(27,108,168,0.3)' }}>
                <MessageCircle size={16} /> Konsultasi Dokter
                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">2</span>
              </button>
            </Link>
          }
        />
        <main className="flex-1 p-8 max-w-3xl">

          {/* Multi-child selector */}
          <div className="animate-fade-up mb-2">
            <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-3">Pilih Anak</p>
            <ChildSelector children={myChildren} selected={selectedChild} onSelect={setSelectedChild} />
          </div>

          {/* Selected Child Hero Card */}
          <div className="card p-6 mb-6 animate-fade-up stagger-2"
            style={{ background: 'linear-gradient(135deg, var(--primary-light) 0%, #EFF6FF 100%)' }}>
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
                style={{ background: 'white', boxShadow: '0 4px 12px rgba(27,108,168,0.15)' }}>
                {selectedChild.gender === 'L' ? '👦' : '👧'}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="font-bold text-[var(--text-primary)] text-xl">{selectedChild.name}</h2>
                  <StatusBadge status={selectedChild.status} size="md" />
                </div>
                <p className="text-sm text-[var(--text-secondary)] mb-3">
                  {selectedChild.age} bulan · {selectedChild.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                </p>
                <div className="flex gap-3 flex-wrap">
                  {[
                    { label: 'Berat', val: `${selectedChild.lastMeasurement?.weight ?? '-'} kg` },
                    { label: 'Tinggi', val: `${selectedChild.lastMeasurement?.height ?? '-'} cm` },
                    { label: 'Lahir', val: selectedChild.birthWeight ? `${selectedChild.birthWeight} kg` : '-' },
                  ].map(m => (
                    <div key={m.label} className="px-3 py-2 rounded-xl bg-white/70">
                      <p className="text-xs text-[var(--text-muted)]">{m.label}</p>
                      <p className="text-sm font-bold text-[var(--text-primary)]">{m.val}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {mealPlan.status === 'approved' && (
              <div className="mt-4 flex items-center gap-2 p-3 rounded-xl" style={{ background: '#D1FAE5', border: '1px solid #6EE7B7' }}>
                <CheckCircle2 size={16} className="text-green-600 flex-shrink-0" />
                <p className="text-xs text-green-800 font-medium">
                  Panduan makan disetujui oleh <strong>{mealPlan.approvedBy}</strong>
                </p>
              </div>
            )}
          </div>

          {/* Quick action cards */}
          <div className="grid grid-cols-2 gap-3 mb-6 animate-fade-up stagger-3">
            <Link href="/orangtua/chat">
              <div className="card p-4 card-hover cursor-pointer" style={{ borderLeft: '4px solid var(--primary)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--primary-light)' }}>
                    <MessageCircle size={18} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">Chat Dokter</p>
                    <p className="text-xs text-[var(--text-muted)]">2 pesan belum dibaca</p>
                  </div>
                  <ChevronRight size={16} className="ml-auto text-[var(--text-muted)]" />
                </div>
              </div>
            </Link>
            <div className="card p-4 card-hover cursor-pointer" style={{ borderLeft: '4px solid #10B981' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#D1FAE5' }}>
                  <Baby size={18} className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Jadwal Posyandu</p>
                  <p className="text-xs text-[var(--text-muted)]">Kamis, 22 Mei 2025</p>
                </div>
                <ChevronRight size={16} className="ml-auto text-[var(--text-muted)]" />
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6 animate-fade-up stagger-4">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background: activeTab === tab.id ? 'var(--primary)' : 'var(--surface)',
                    color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                    border: activeTab === tab.id ? 'none' : '1px solid var(--border)',
                    boxShadow: activeTab === tab.id ? '0 4px 14px rgba(27,108,168,0.3)' : 'none',
                  }}>
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'grafik' ? (
            <div className="card p-6 animate-fade-in">
              <p className="font-semibold text-[var(--text-primary)] mb-1">Kurva Tumbuh Kembang</p>
              <p className="text-xs text-[var(--text-muted)] mb-5">
                Garis biru = {selectedChild.name.split(' ')[0]}, garis hijau putus-putus = standar WHO
              </p>
              <KMSChart data={MOCK_GROWTH_DATA} type="weight" childName={selectedChild.name.split(' ')[0]} />
              <div className="mt-5 pt-4 border-t border-[var(--border)]">
                <KMSChart data={MOCK_GROWTH_DATA} type="height" childName={selectedChild.name.split(' ')[0]} />
              </div>
              <div className="mt-5 p-4 rounded-2xl" style={{ background: 'var(--surface-2)' }}>
                <p className="text-sm font-semibold text-[var(--text-primary)] mb-2">📊 Interpretasi Grafik</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {selectedChild.status === 'normal'
                    ? `Tumbuh kembang ${selectedChild.name.split(' ')[0]} dalam batas normal standar WHO. Pertahankan pola makan bergizi dan penimbangan rutin setiap bulan.`
                    : `Pertumbuhan ${selectedChild.name.split(' ')[0]} perlu perhatian khusus. Ikuti panduan makan dari dokter dan lakukan penimbangan rutin setiap bulan.`}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">Menu Harian</p>
                  <p className="text-xs text-[var(--text-muted)]">Resep untuk {selectedChild.name.split(' ')[0]}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: '#D1FAE5', color: '#065F46' }}>
                  <CheckCircle2 size={12} /> Disetujui Dokter
                </div>
              </div>
              <RecipeCard recipe={mealPlan.breakfast} meal="Makan Pagi" icon="🌅" />
              <RecipeCard recipe={mealPlan.lunch} meal="Makan Siang" icon="☀️" />
              <RecipeCard recipe={mealPlan.dinner} meal="Makan Malam" icon="🌙" />
            </div>
          )}
        </main>

        {/* Floating Download Button */}
        <button onClick={handleDownload} disabled={downloading}
          className="fixed bottom-8 right-8 flex items-center gap-3 px-6 py-4 rounded-2xl text-white text-sm font-semibold shadow-2xl z-50 transition-all hover:scale-105 disabled:opacity-70"
          style={{ background: 'linear-gradient(135deg, #10B981, #059669)', boxShadow: '0 8px 24px rgba(16,185,129,0.4)' }}>
          {downloading ? <><Loader2 size={18} className="animate-spin" /> Mengunduh...</> : <><Download size={18} /> Unduh Rapor PDF</>}
        </button>
      </div>
    </div>
  );
}
