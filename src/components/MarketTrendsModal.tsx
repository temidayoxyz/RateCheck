import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Globe, BarChart as BarChartIcon } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';

interface MarketTrendsModalProps {
  onClose: () => void;
}

const mockTrendsData = [
  { region: 'North America', avgRate: 95 },
  { region: 'Western Europe', avgRate: 75 },
  { region: 'Eastern Europe', avgRate: 45 },
  { region: 'Latin America', avgRate: 35 },
  { region: 'Asia Pacific', avgRate: 30 },
];

export default function MarketTrendsModal({ onClose }: MarketTrendsModalProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-[#2A2A2A]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-500">
              <Globe className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-serif text-slate-900 dark:text-white">Global Market Trends</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin"></div>
              <p className="text-sm text-slate-500 dark:text-neutral-400">Fetching latest industry benchmarks...</p>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#333]">
                  <h3 className="text-slate-500 dark:text-neutral-400 font-bold tracking-wider uppercase text-[10px] mb-2">Global Average</h3>
                  <p className="text-2xl font-light text-slate-900 dark:text-white">$56<span className="text-sm text-slate-400">/hr</span></p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#333]">
                  <h3 className="text-slate-500 dark:text-neutral-400 font-bold tracking-wider uppercase text-[10px] mb-2">YoY Growth</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-light text-emerald-600 dark:text-emerald-500">+12%</p>
                    <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-500" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <BarChartIcon className="w-4 h-4 text-slate-400" /> Regional Hourly Rates (Software Dev)
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockTrendsData} layout="vertical" margin={{ top: 0, right: 0, left: 30, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis type="number" tickFormatter={(val) => `$${val}`} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <YAxis dataKey="region" type="category" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0F0F0F', borderColor: '#334155', color: '#fff', fontSize: '12px', borderRadius: '8px' }}
                        cursor={{ fill: 'transparent' }}
                      />
                      <Bar dataKey="avgRate" radius={[0, 4, 4, 0]} maxBarSize={30}>
                        {mockTrendsData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#64748b'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-800 dark:text-blue-300 text-sm leading-relaxed">
                <strong className="block mb-1 font-semibold text-blue-900 dark:text-blue-200">Market Insight</strong>
                Freelancers targeting US and Western European clients continue to see the highest margins, but Eastern Europe and Latin America are seeing the fastest wage growth as remote work normalizes globally.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
