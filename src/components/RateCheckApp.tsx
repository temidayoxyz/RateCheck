import React, { useState, useEffect } from 'react';
import { PricingAnalysis, PricingHistoryItem } from '../types';
import InputSection from './InputSection';
import ResultsSection from './ResultsSection';
import HistorySection from './HistorySection';
import MarketTrendsModal from './MarketTrendsModal';
import ComparisonModal from './ComparisonModal';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface RateCheckAppProps {
  onBack: () => void;
}

export default function RateCheckApp({ onBack }: RateCheckAppProps) {
  const [currentResult, setCurrentResult] = useState<PricingAnalysis | null>(null);
  const [history, setHistory] = useState<PricingHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [isTrendsModalOpen, setIsTrendsModalOpen] = useState(false);
  const [comparisonItems, setComparisonItems] = useState<[PricingHistoryItem, PricingHistoryItem] | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('pricing_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Could not load history');
      }
    }
  }, []);

  const saveToHistory = (inputs: any, result: PricingAnalysis) => {
    const newItem: PricingHistoryItem = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      inputs,
      result
    };
    
    // Keep last 10
    const newHistory = [newItem, ...history].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('pricing_history', JSON.stringify(newHistory));
  };

  const handleAnalyze = async (formData: any) => {
    setIsLoading(true);
    setError(null);
    setCurrentResult(null);
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to analyze pricing. Please try again.');
      }
      
      const data: PricingAnalysis = await response.json();
      setCurrentResult(data);
      saveToHistory(formData, data);
      
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadHistoryItem = (item: PricingHistoryItem) => {
    setCurrentResult(item.result);
  };

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear your history?')) {
      setHistory([]);
      localStorage.removeItem('pricing_history');
      setCurrentResult(null);
    }
  };

  const handleCompare = (item1: PricingHistoryItem, item2: PricingHistoryItem) => {
    setComparisonItems([item1, item2]);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 dark:bg-[#0F0F0F] text-slate-900 dark:text-[#E0E0E0] font-sans overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-900 dark:selection:text-white transition-colors duration-300">
      
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-[#2A2A2A] bg-white dark:bg-[#141414] transition-colors duration-300">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-neutral-500 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1A1A1A] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
              <span className="text-white dark:text-[#0F0F0F] font-bold text-lg">$</span>
            </div>
            <span className="text-lg font-semibold tracking-tight">RateCheck</span>
          </div>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <ThemeToggle />
          <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 dark:text-neutral-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            AI ACTIVE
          </div>
          <div className="h-8 w-[1px] bg-slate-200 dark:bg-[#2A2A2A] hidden sm:block transition-colors"></div>
          <button onClick={() => setIsTrendsModalOpen(true)} className="text-sm font-semibold text-emerald-600 dark:text-emerald-500 cursor-pointer hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors hidden sm:block">
            Global Trends
          </button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden flex-col lg:flex-row flex-nowrap">
        
        <aside className="w-full lg:w-64 border-r border-slate-200 dark:border-[#2A2A2A] bg-white dark:bg-[#111111] overflow-y-auto max-lg:hidden shrink-0 transition-colors duration-300">
          <HistorySection 
            history={history} 
            onSelect={loadHistoryItem} 
            onClear={clearHistory}
            onCompare={handleCompare}
          />
        </aside>

        <div className="w-full lg:w-[400px] p-6 lg:p-8 overflow-y-auto border-r border-slate-200 dark:border-[#2A2A2A] bg-slate-50 dark:bg-[#0F0F0F] shrink-0 transition-colors duration-300">
          <InputSection onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        
        <div className="flex-1 bg-slate-100 dark:bg-[#0A0A0A] p-6 lg:p-8 overflow-y-auto relative min-w-0 transition-colors duration-300">
          {!currentResult && !isLoading && !error && (
            <div className="flex items-center justify-center h-full text-slate-400 dark:text-neutral-600 italic font-serif flex-col gap-4 text-center">
              <span className="text-3xl sm:text-4xl text-slate-300 dark:text-[#2A2A2A] transition-colors">Select or analyze a project</span>
              <span className="text-sm font-sans not-italic text-slate-500 dark:text-neutral-500">Your reality check results will appear here</span>
            </div>
          )}

          {error && (
            <div className="p-5 rounded-lg border border-red-500/20 bg-red-50 dark:bg-red-500/5 text-red-600 dark:text-red-400 flex flex-col gap-2 items-start animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
              <p className="text-sm opacity-80 pl-6">
                Check if the API proxy is running correctly. Wait a moment and try again.
              </p>
            </div>
          )}

          {currentResult && !isLoading && (
            <ResultsSection data={currentResult} />
          )}
        </div>
      </main>

      <footer className="bg-white dark:bg-[#141414] border-t border-slate-200 dark:border-[#2A2A2A] px-6 py-2 flex items-center justify-between text-[10px] text-slate-500 dark:text-neutral-600 tracking-wider uppercase font-medium max-sm:hidden transition-colors duration-300">
        <div className="flex gap-6">
          <span>Session Active</span>
        </div>
        <div className="flex gap-4">
          <span className="text-emerald-700 dark:text-emerald-900">Market data updated</span>
          <span className="text-slate-400 dark:text-neutral-400">System Ready</span>
        </div>
      </footer>

      {isTrendsModalOpen && (
        <MarketTrendsModal onClose={() => setIsTrendsModalOpen(false)} />
      )}

      {comparisonItems && (
        <ComparisonModal 
          item1={comparisonItems[0]} 
          item2={comparisonItems[1]} 
          onClose={() => setComparisonItems(null)} 
        />
      )}
    </div>
  );
}
