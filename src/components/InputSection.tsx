import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (data: any) => void;
  isLoading: boolean;
}

export default function InputSection({ onAnalyze, isLoading }: InputSectionProps) {
  const [formData, setFormData] = useState({
    description: '',
    freelancerLevel: 'Mid-level',
    clientCountry: 'United States',
    freelancerCountry: 'United States',
    deadline: 'Standard',
    pricingType: 'Fixed Project',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim()) return;
    onAnalyze(formData);
  };

  const inputClass = "w-full bg-white dark:bg-[#1A1A1A] border border-slate-300 dark:border-[#333] rounded-lg p-2 text-sm text-slate-900 dark:text-neutral-300 focus:border-emerald-500 outline-none transition-colors appearance-none";

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-light mb-2 italic font-serif text-slate-900 dark:text-white">Reality Checker</h1>
        <p className="text-sm text-slate-500 dark:text-neutral-400">Paste your job description to see what the market actually pays.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="description" className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 block mb-2 font-bold">
            Project Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            placeholder="I need a full-stack developer to build a fintech dashboard with real-time charting and Stripe integration..."
            className="w-full h-32 bg-white dark:bg-[#1A1A1A] border border-slate-300 dark:border-[#333] rounded-lg p-3 text-sm focus:border-emerald-500 text-slate-900 dark:text-neutral-300 outline-none resize-none transition-colors placeholder:text-slate-400 dark:placeholder:text-neutral-600"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="freelancerLevel" className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 block mb-2 font-bold">
              Experience
            </label>
            <select
              id="freelancerLevel"
              name="freelancerLevel"
              className={inputClass}
              value={formData.freelancerLevel}
              onChange={handleChange}
            >
              <option>Beginner (0-2 years)</option>
              <option>Mid-level (3-5 years)</option>
              <option>Senior (5-10 years)</option>
              <option>Expert / Agency (10+ years)</option>
            </select>
          </div>

          <div>
            <label htmlFor="pricingType" className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 block mb-2 font-bold">
              Pricing Structure
            </label>
            <select
              id="pricingType"
              name="pricingType"
              className={inputClass}
              value={formData.pricingType}
              onChange={handleChange}
            >
              <option>Fixed Project</option>
              <option>Hourly Rate</option>
              <option>Retainer (Monthly)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="clientCountry" className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 block mb-2 font-bold">
              Client Country
            </label>
            <select
              id="clientCountry"
              name="clientCountry"
              className={inputClass}
              value={formData.clientCountry}
              onChange={handleChange}
            >
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Western Europe</option>
              <option>Eastern Europe</option>
              <option>Latin America</option>
              <option>Middle East</option>
              <option>India</option>
              <option>Nigeria / Africa</option>
              <option>Southeast Asia</option>
              <option>Other / Unknown</option>
            </select>
          </div>

          <div>
            <label htmlFor="freelancerCountry" className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 block mb-2 font-bold">
              Your Country
            </label>
            <select
              id="freelancerCountry"
              name="freelancerCountry"
              className={inputClass}
              value={formData.freelancerCountry}
              onChange={handleChange}
            >
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Western Europe</option>
              <option>Eastern Europe</option>
              <option>Latin America</option>
              <option>Middle East</option>
              <option>India</option>
              <option>Nigeria / Africa</option>
              <option>Southeast Asia</option>
              <option>Other / Unknown</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="deadline" className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500 block mb-2 font-bold">
            Deadline Urgency
          </label>
          <select
            id="deadline"
            name="deadline"
            className={inputClass}
            value={formData.deadline}
            onChange={handleChange}
          >
            <option>Standard / Flexible</option>
            <option>Urgent (Needs it ASAP)</option>
            <option>Rushed (Unreasonable timeline)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading || !formData.description.trim()}
          className="w-full py-4 mt-2 bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-400 text-white dark:text-[#0F0F0F] font-bold rounded-lg transition-colors text-sm uppercase tracking-widest flex justify-center items-center gap-2 disabled:opacity-50 disabled:hover:bg-emerald-500"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-white dark:text-[#0F0F0F]" />
              Analyzing...
            </>
          ) : (
            'Analyze Pricing Reality'
          )}
        </button>
      </form>
    </div>
  );
}
