import { NutritionStatus } from '@/types';

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
}

export function calcAge(birthDate: string): string {
  const birth = new Date(birthDate);
  const now = new Date();
  const months = (now.getFullYear() - birth.getFullYear()) * 12
    + (now.getMonth() - birth.getMonth());
  if (months < 12) return `${months} bulan`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m > 0 ? `${y} thn ${m} bln` : `${y} tahun`;
}

export function getStatusLabel(status: NutritionStatus): string {
  const map: Record<NutritionStatus, string> = {
    normal: 'Gizi Baik',
    kurang: 'Gizi Kurang',
    stunting: 'Stunting',
    wasting: 'Wasting',
  };
  return map[status];
}

export function getStatusColor(status: NutritionStatus) {
  const map: Record<NutritionStatus, { bg: string; text: string; border: string }> = {
    normal: { bg: '#D1FAE5', text: '#065F46', border: '#6EE7B7' },
    kurang: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
    stunting: { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' },
    wasting: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
  };
  return map[status];
}

export function formatWeight(kg: number): string {
  return `${kg.toFixed(1)} kg`;
}

export function formatHeight(cm: number): string {
  return `${cm.toFixed(1)} cm`;
}
