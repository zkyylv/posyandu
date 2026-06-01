'use client';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine, Area, AreaChart
} from 'recharts';
import { MOCK_GROWTH_DATA } from '@/constants/mockData';

interface KMSChartProps {
  data?: typeof MOCK_GROWTH_DATA;
  type?: 'weight' | 'height';
  childName?: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="card p-3 text-sm shadow-xl">
        <p className="font-semibold text-[var(--text-primary)] mb-1">Usia {label} bulan</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="text-xs">
            {p.name}: <strong>{p.value} {p.name.includes('BB') || p.name.includes('weight') ? 'kg' : 'cm'}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function KMSChart({ data = MOCK_GROWTH_DATA, type = 'weight', childName = 'Anak' }: KMSChartProps) {
  const isWeight = type === 'weight';
  const dataKey = isWeight ? 'weight' : 'height';
  const normalKey = isWeight ? 'weightNormal' : 'heightNormal';
  const unit = isWeight ? 'kg' : 'cm';
  const label = isWeight ? 'Berat Badan' : 'Tinggi Badan';

  return (
    <div className="w-full h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">Grafik KMS Digital</p>
          <p className="text-xs text-[var(--text-muted)]">{label} vs Standar WHO</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 rounded bg-[var(--primary)] inline-block" />
            <span className="text-[var(--text-secondary)]">{childName}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 rounded bg-[var(--status-green)] inline-block" style={{ borderStyle: 'dashed', height: 1 }} />
            <span className="text-[var(--text-secondary)]">Standar WHO</span>
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="childGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="normalGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--status-green)" stopOpacity={0.1} />
              <stop offset="95%" stopColor="var(--status-green)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="age"
            tickFormatter={(v) => `${v}bln`}
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}${unit}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey={normalKey}
            name={`Standar ${label}`}
            stroke="var(--status-green)"
            strokeWidth={2}
            strokeDasharray="5 3"
            fill="url(#normalGrad)"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            name={`${label} ${childName}`}
            stroke="var(--primary)"
            strokeWidth={2.5}
            fill="url(#childGrad)"
            dot={{ r: 3, fill: 'var(--primary)', strokeWidth: 2, stroke: 'white' }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
