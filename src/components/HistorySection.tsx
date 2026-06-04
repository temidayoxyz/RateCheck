import React, { useState } from 'react';
import { PricingHistoryItem } from '../types';

interface HistorySectionProps {
  history: PricingHistoryItem[];
  onSelect: (item: PricingHistoryItem) => void;
  onClear: () => void;
  onCompare: (item1: PricingHistoryItem, item2: PricingHistoryItem) => void;
}

export default function HistorySection({ history, onSelect, onClear, onCompare }: HistorySectionProps) {
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<PricingHistoryItem[]>([]);

  const handleItemClick = (item: PricingHistoryItem) => {
    if (isCompareMode) {
      if (selectedForCompare.find(i => i.id === item.id)) {
        setSelectedForCompare(selectedForCompare.filter(i => i.id !== item.id));
      } else {
        if (selectedForCompare.length < 2) {
          const newSelection = [...selectedForCompare, item];
          setSelectedForCompare(newSelection);
          if (newSelection.length === 2) {
            onCompare(newSelection[0], newSelection[1]);
            setIsCompareMode(false);
            setSelectedForCompare([]);
          }
        }
      }
    } else {
      onSelect(item);
    }
  };

  const toggleCompareMode = () => {
    setIsCompareMode(!isCompareMode);
    setSelectedForCompare([]);
  };

  return (
    <div className="flex flex-col h-full p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-neutral-500 font-bold">Pricing History</h2>
        {history.length > 0 && (
          <div className="flex gap-4 items-center">
            {history.length > 1 && (
              <button 
                onClick={toggleCompareMode}
                className={`text-[10px] uppercase font-bold transition-colors ${
                  isCompareMode 
                    ? 'text-emerald-600 dark:text-emerald-500' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-neutral-600 dark:hover:text-white'
                }`}
              >
                {isCompareMode ? 'Cancel' : 'Compare'}
              </button>
            )}
            <button 
              onClick={onClear}
              className="text-[10px] uppercase text-slate-500 hover:text-red-600 dark:text-neutral-600 dark:hover:text-red-500 font-bold transition-colors"
            >
              Clear
            </button>
          </div>
        )}
      </div>
      
      {isCompareMode && (
         <div className="mb-4 text-xs text-emerald-600 dark:text-emerald-400 font-medium">Select 2 items to compare</div>
      )}

      {history.length === 0 ? (
        <div className="text-[11px] text-slate-500 dark:text-neutral-500 text-center p-4 border border-dashed border-slate-300 dark:border-[#2A2A2A] rounded-lg transition-colors">
          No history yet. Your estimates will appear here.
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => {
            const isSelected = selectedForCompare.some((i) => i.id === item.id);
            return (
              <div
                key={item.id}
                onClick={() => handleItemClick(item)}
                role="button"
                className={`p-3 rounded-lg border transition-all flex flex-col group cursor-pointer ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
                    : 'border-slate-200 dark:border-transparent bg-slate-50 dark:bg-[#141414] hover:bg-slate-100 dark:hover:bg-[#181818] hover:border-emerald-500/50'
                }`}
              >
                <div className="flex justify-between mt-1 items-center mb-1">
                  <p className={`text-sm font-medium truncate pr-2 transition-colors ${isSelected ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-[#E0E0E0] group-hover:text-emerald-600 dark:group-hover:text-emerald-400'}`}>
                    {item.result.scope.project_type}
                  </p>
                  <span className={`text-[10px] italic whitespace-nowrap ${isSelected ? 'text-emerald-600 dark:text-emerald-500/70' : 'text-slate-500 dark:text-neutral-600'}`}>
                     {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className={`text-[10px] italic uppercase ${isSelected ? 'text-emerald-600/70 dark:text-emerald-400/70' : 'text-slate-500 dark:text-neutral-500'}`}>
                    {item.inputs.pricingType.split(' ')[0]}
                  </span>
                  <span className={`text-xs font-mono italic ${isSelected ? 'text-emerald-700 dark:text-emerald-400' : 'text-emerald-600 dark:text-emerald-500'}`}>
                    {item.result.pricing.recommended_price_target}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
