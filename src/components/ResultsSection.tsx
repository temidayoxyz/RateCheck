import React, { useState } from 'react';
import { PricingAnalysis } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

interface ResultsSectionProps {
  data: PricingAnalysis;
}

export default function ResultsSection({ data }: ResultsSectionProps) {
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessage(id);
    setTimeout(() => setCopiedMessage(null), 2000);
  };

  const getChartData = () => {
    let low = data.pricing.price_low;
    let high = data.pricing.price_high;
    let target = data.pricing.price_target;
    
    if (!low || !high || !target) {
        const cleanStr = (s: string) => s.replace(/,/g, '');
        const matches = cleanStr(data.pricing.recommended_price_range).match(/\d+/g);
        if (matches && matches.length >= 2) {
            low = parseInt(matches[0]);
            high = parseInt(matches[1]);
            const targetMatch = cleanStr(data.pricing.recommended_price_target).match(/\d+/g);
            target = targetMatch ? parseInt(targetMatch.join('')) : Math.round((low + high) / 2);
        } else {
            return [];
        }
    }
    
    return [
      { name: 'Low', value: low, fill: '#64748b' },
      { name: 'Target', value: target, fill: '#10b981' },
      { name: 'High', value: high, fill: '#64748b' }
    ];
  };

  const chartData = getChartData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-2 text-white text-xs rounded shadow-xl">
          <p className="font-bold">{label}</p>
          <p>${payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] rounded-2xl p-6 relative overflow-hidden transition-colors duration-300">
        <div className="flex justify-between items-start mb-4">
          <span className="text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-500 font-bold">Recommended Quote</span>
          <span className="text-xs text-slate-500 dark:text-neutral-500 font-mono">Confidence: 94%</span>
        </div>
        <div className="flex items-baseline gap-4 flex-wrap">
          <h3 className="text-5xl font-light font-serif text-slate-900 dark:text-white tracking-tight">
            {data.pricing.recommended_price_target}
          </h3>
          <span className="text-2xl text-slate-400 dark:text-neutral-600 font-light font-serif hidden sm:inline">-</span>
          <span className="text-2xl font-light font-serif text-slate-900 dark:text-white tracking-tight hidden sm:inline">
            Range {data.pricing.recommended_price_range}
          </span>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
             <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-500 text-[10px] font-bold rounded whitespace-nowrap">
                {data.scope.project_type.toUpperCase()}
             </span>
             <span className="px-2 py-1 bg-slate-100 dark:bg-[#1A1A1A] text-slate-600 dark:text-neutral-400 text-[10px] font-bold rounded whitespace-nowrap border border-slate-200 dark:border-[#333]">
                {data.scope.estimated_complexity.toUpperCase()} COMPLEXITY
             </span>
        </div>
        <p className="mt-4 text-sm text-slate-500 dark:text-neutral-400 leading-relaxed italic font-serif">
          "{data.pricing.market_insights}"
        </p>

        {chartData.length > 0 && (
          <div className="mt-8 h-48 w-full border-t border-slate-200 dark:border-[#2A2A2A] pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(val) => `$${val}`} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40} animationDuration={1000}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} className="transition-all duration-300 hover:brightness-110" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold border-b border-slate-200 dark:border-[#2A2A2A] pb-2 transition-colors">
            Why this price?
          </h4>
          {data.pricing.reasoning.map((item, i) => (
             <div key={i} className="flex items-start text-sm gap-2">
                <span className="text-emerald-500 shrink-0 mt-1">&bull;</span>
                <span className="text-slate-700 dark:text-neutral-300">{item}</span>
             </div>
          ))}
        </div>
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold border-b border-slate-200 dark:border-[#2A2A2A] pb-2 transition-colors">Project Scope Estimate</h4>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500 dark:text-neutral-500">Estimated Time</span>
            <span className="font-mono text-slate-700 dark:text-neutral-300">{data.scope.estimated_hours}</span>
          </div>
          <div className="flex justify-between items-start text-sm">
            <span className="text-slate-500 dark:text-neutral-500">Deliverables</span>
            <div className="text-right flex flex-col gap-1 items-end">
                {data.scope.deliverables.map((item, i) => (
                    <span key={i} className="text-slate-700 dark:text-white bg-slate-100 dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#2A2A2A] px-2 py-0.5 rounded text-[11px] max-w-[200px] truncate transition-colors" title={item}>{item}</span>
                ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-[#2A2A2A] pt-8 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold">Proposal Drafter</h4>
          <button 
            onClick={() => handleCopy(data.communication.quote_message, 'quote')}
            className="text-[10px] uppercase text-emerald-600 dark:text-emerald-500 font-bold hover:underline transition-all"
          >
            {copiedMessage === 'quote' ? 'Copied!' : 'Copy Message'}
          </button>
        </div>
        <div className="bg-slate-100 dark:bg-[#111111] p-5 rounded-xl border border-dashed border-slate-300 dark:border-[#333] text-sm text-slate-700 dark:text-neutral-300 leading-relaxed font-serif italic mb-6 transition-colors">
          "{data.communication.quote_message}"
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#141414] rounded-xl border border-slate-200 dark:border-[#2A2A2A] overflow-hidden flex flex-col transition-colors">
            <div className="bg-slate-50 dark:bg-[#181818] px-4 py-3 border-b border-slate-200 dark:border-[#2A2A2A] flex justify-between items-center transition-colors">
              <span className="text-[10px] uppercase tracking-widest text-amber-600 dark:text-amber-500 font-bold">If "Too Expensive"</span>
              <button 
                  onClick={() => handleCopy(data.communication.pushback_response, 'pushback')}
                  className="text-[10px] text-amber-600/70 dark:text-amber-500/70 hover:text-amber-600 dark:hover:text-amber-500 transition-colors uppercase font-bold"
                >
                  {copiedMessage === 'pushback' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="p-4 text-sm text-slate-500 dark:text-neutral-400 italic font-serif transition-colors">
               "{data.communication.pushback_response}"
            </div>
          </div>

          <div className="bg-white dark:bg-[#141414] rounded-xl border border-slate-200 dark:border-[#2A2A2A] overflow-hidden flex flex-col transition-colors">
            <div className="bg-slate-50 dark:bg-[#181818] px-4 py-3 border-b border-slate-200 dark:border-[#2A2A2A] flex justify-between items-center transition-colors">
              <span className="text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-500 font-bold">Offer Reduced Scope</span>
              <button 
                  onClick={() => handleCopy(data.communication.reduced_scope_options, 'reduced')}
                  className="text-[10px] text-emerald-600/70 dark:text-emerald-500/70 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors uppercase font-bold"
                >
                  {copiedMessage === 'reduced' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="p-4 text-sm text-slate-500 dark:text-neutral-400 italic font-serif transition-colors">
              "{data.communication.reduced_scope_options}"
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
