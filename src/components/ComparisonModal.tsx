import React from 'react';
import { X, ArrowRightLeft } from 'lucide-react';
import { PricingHistoryItem } from '../types';

interface ComparisonModalProps {
  item1: PricingHistoryItem;
  item2: PricingHistoryItem;
  onClose: () => void;
}

export default function ComparisonModal({ item1, item2, onClose }: ComparisonModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-[#2A2A2A] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-500">
              <ArrowRightLeft className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-serif text-slate-900 dark:text-white">Compare Estimates</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-2 gap-8 text-sm">
            {/* Column 1 */}
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#333]">
                <h3 className="text-slate-500 dark:text-neutral-400 font-bold tracking-wider uppercase text-[10px] mb-1">Quote A ({new Date(item1.date).toLocaleDateString()})</h3>
                <p className="text-2xl font-light text-slate-900 dark:text-white">{item1.result.pricing.recommended_price_target}</p>
                <p className="text-sm text-slate-500 dark:text-neutral-400">{item1.result.scope.project_type}</p>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold border-b border-slate-200 dark:border-[#2A2A2A] pb-2 mb-3">Context</h4>
                <div className="space-y-2 text-slate-700 dark:text-neutral-300">
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Client:</span> {item1.inputs.clientCountry}</p>
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">You:</span> {item1.inputs.freelancerCountry}</p>
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Exp:</span> {item1.inputs.freelancerLevel}</p>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold border-b border-slate-200 dark:border-[#2A2A2A] pb-2 mb-3">Scope</h4>
                <div className="space-y-2 text-slate-700 dark:text-neutral-300">
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Complexity:</span> {item1.result.scope.estimated_complexity}</p>
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Time:</span> {item1.result.scope.estimated_hours}</p>
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#333]">
                <h3 className="text-slate-500 dark:text-neutral-400 font-bold tracking-wider uppercase text-[10px] mb-1">Quote B ({new Date(item2.date).toLocaleDateString()})</h3>
                <p className="text-2xl font-light text-slate-900 dark:text-white">{item2.result.pricing.recommended_price_target}</p>
                <p className="text-sm text-slate-500 dark:text-neutral-400">{item2.result.scope.project_type}</p>
              </div>

               <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold border-b border-slate-200 dark:border-[#2A2A2A] pb-2 mb-3">Context</h4>
                <div className="space-y-2 text-slate-700 dark:text-neutral-300">
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Client:</span> {item2.inputs.clientCountry}</p>
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">You:</span> {item2.inputs.freelancerCountry}</p>
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Exp:</span> {item2.inputs.freelancerLevel}</p>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-bold border-b border-slate-200 dark:border-[#2A2A2A] pb-2 mb-3">Scope</h4>
                <div className="space-y-2 text-slate-700 dark:text-neutral-300">
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Complexity:</span> {item2.result.scope.estimated_complexity}</p>
                  <p><span className="text-slate-500 dark:text-neutral-500 w-24 inline-block">Time:</span> {item2.result.scope.estimated_hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
