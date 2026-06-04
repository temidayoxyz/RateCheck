import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, Lock, Shield, TrendingUp, Zap, ChevronRight, BarChart, CheckCircle2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import heroImg from '../assets/images/hero_illustration_1780575979469.png';
import marketImg from '../assets/images/market_map_illustration_1780575995951.png';
import valueImg from '../assets/images/value_illustration_1780576011879.png';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F0F0F] text-slate-900 dark:text-[#E0E0E0] font-sans selection:bg-emerald-500/30 selection:text-emerald-900 dark:selection:text-white transition-colors duration-300">
      
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 dark:bg-[#141414]/80 backdrop-blur-md border-b border-slate-200 dark:border-[#2A2A2A] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
              <span className="text-white dark:text-[#0F0F0F] font-bold text-lg">$</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">RateCheck</span>
          </div>
          <div className="flex items-center gap-6">
            <ThemeToggle />
            <button 
              onClick={onStart}
              className="px-5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-400 text-white dark:text-[#0F0F0F] font-bold text-sm tracking-wide transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-16 overflow-hidden">
        
        {/* Section 1: Hero */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" animate="visible" variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-500 text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                AI-Powered Pricing Intelligence
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-light font-serif tracking-tight leading-[1.1] mb-6 text-slate-900 dark:text-white">
                Stop guessing <br/> <span className="font-medium italic">your rates.</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg text-slate-500 dark:text-neutral-400 mb-8 leading-relaxed max-w-lg">
                Paste any project description and instantly see what freelancers like you actually charge in different markets. Know your worth.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <button onClick={onStart} className="px-8 py-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-[#0F0F0F] font-bold text-lg hover:bg-slate-800 dark:hover:bg-neutral-200 transition-colors flex items-center gap-2 group">
                  Start Reality Check
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2 } }}
              className="relative relative z-10 hidden lg:block"
            >
               <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent blur-3xl -z-10 rounded-full w-3/4 h-3/4 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
               <img src={heroImg} alt="Freelancer workspace" className="w-full h-auto rounded-2xl shadow-2xl shadow-emerald-900/5 ring-1 ring-slate-200 dark:ring-white/10" />
            </motion.div>
          </div>
        </section>

        {/* Section 2: The Problem */}
        <section className="py-24 bg-white dark:bg-[#111111] transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-3xl mx-auto">
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-light font-serif mb-6 text-slate-900 dark:text-white">
                Leaving money on the table?
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-slate-500 dark:text-neutral-400 leading-relaxed mb-16">
                Most freelancers price based on gut feeling, outdated blogs, or fear of losing the client. This leads to undercharging for complex work and losing premium clients who associate low rates with low quality.
              </motion.p>
            </motion.div>
            
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { icon: TrendingUp, title: "Undervaluation", desc: "Pricing consistently below market average due to imposter syndrome." },
                 { icon: Globe, title: "Regional Blindspots", desc: "Failing to account for the client's purchasing power based on location." },
                 { icon: Shield, title: "Scope Creep", desc: "Setting arbitrary flat rates without rigorous scope breakdown." }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="p-8 rounded-2xl bg-slate-50 dark:bg-[#181818] border border-slate-200 dark:border-[#2A2A2A] text-left transition-colors duration-300"
                 >
                   <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-[#2A2A2A] flex items-center justify-center mb-6 text-slate-600 dark:text-neutral-300">
                     <item.icon className="w-6 h-6" />
                   </div>
                   <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">{item.title}</h3>
                   <p className="text-slate-500 dark:text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>

        {/* Section 3: Value Proposition */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 md:order-1">
               <img src={valueImg} alt="Value expansion" className="w-full max-w-md mx-auto rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none dark:ring-1 dark:ring-white/10" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="order-1 md:order-2">
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-4xl font-light font-serif mb-6 text-slate-900 dark:text-white">
                Price with precision. <br/> <span className="text-emerald-600 dark:text-emerald-500 italic">Bill with confidence.</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-slate-500 dark:text-neutral-400 mb-8 leading-relaxed">
                By analyzing the project complexity against global market data, RateCheck provides a hyper-accurate, justifiable pricing range for your specific situation.
              </motion.p>
              <motion.ul variants={staggerContainer} className="space-y-4">
                {['Scope extraction and formatting', 'Location-based pricing adjustments', 'Client communication drafter'].map((item, i) => (
                  <motion.li key={i} variants={fadeInUp} className="flex items-center gap-3 text-slate-700 dark:text-neutral-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </section>

        {/* Section 4: Global Intelligence */}
        <section className="py-24 bg-slate-900 dark:bg-[#0A0A0A] text-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-4xl font-light font-serif mb-6">
                Market Intelligence Maps
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-slate-400 dark:text-neutral-400 mb-8 leading-relaxed">
                A freelancer in Nigeria charging a client in the USA shouldn't use local Nigerian market rates. RateCheck automatically accounts for geographic economic arbitrage.
              </motion.p>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
               <img src={marketImg} alt="Market mapping" className="w-full rounded-2xl opacity-90 ring-1 ring-white/10" />
            </motion.div>
          </div>
        </section>

        {/* Section 5: How it works */}
        <section className="py-24 bg-white dark:bg-[#111111] transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 text-center">
             <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl lg:text-4xl font-light font-serif mb-16 text-slate-900 dark:text-white">
                How it works
             </motion.h2>
             
             <div className="grid md:grid-cols-3 gap-8">
               {[
                 { step: "01", title: "Input Specs", desc: "Paste the job description and your experience level." },
                 { step: "02", title: "AI Analysis", desc: "Our engine maps it against market data and complexity." },
                 { step: "03", title: "Get Rate & Script", desc: "Receive your target price and a pre-written proposal." }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="relative p-8 rounded-2xl bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] text-left overflow-hidden transition-colors duration-300"
                 >
                   <span className="absolute -top-4 -right-4 text-8xl font-black text-slate-100 dark:text-white/[0.03] select-none">{item.step}</span>
                   <h3 className="text-xl font-semibold mb-3 mt-4 text-slate-900 dark:text-white relative z-10">{item.title}</h3>
                   <p className="text-slate-500 dark:text-neutral-400 text-sm leading-relaxed relative z-10">{item.desc}</p>
                 </motion.div>
               ))}
             </div>
          </div>
        </section>
        
        {/* Section 6: Social Proof */}
        <section className="py-24 border-t border-slate-200 dark:border-[#2A2A2A] transition-colors duration-300">
          <div className="max-w-4xl mx-auto px-6 text-center">
             <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-serif italic text-slate-600 dark:text-neutral-400 mb-12">
               "RateCheck helped me quote $4,500 for a project I was going to charge $2,000 for. The client accepted without hesitation."
             </motion.h2>
             <div className="flex items-center justify-center gap-12 opacity-50 grayscale select-none flex-wrap">
               <span className="font-bold text-xl tracking-widest text-slate-800 dark:text-white">UPWORK PROS</span>
               <span className="font-bold text-xl tracking-widest text-slate-800 dark:text-white">TOP TALENT</span>
               <span className="font-bold text-xl tracking-widest text-slate-800 dark:text-white">INDIE HACKERS</span>
             </div>
          </div>
        </section>

        {/* Section 7: Features Grid */}
        <section className="py-24 bg-white dark:bg-[#111111] transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6">
             <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                   <h2 className="text-3xl lg:text-4xl font-light font-serif mb-4 text-slate-900 dark:text-white">Everything you need</h2>
                   <p className="text-slate-500 dark:text-neutral-400 max-w-xl">A complete toolkit for professional freelancer pricing.</p>
                </div>
             </div>
             
             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                 { title: "Pushback Scripts", desc: "Pre-written responses when clients say 'too expensive'." },
                 { title: "Scope Detection", desc: "Automatically spots missing requirements." },
                 { title: "Rate History", desc: "Local history of all your quotes and analyses." },
                 { title: "Urgency Multipliers", desc: "Adjusts pricing based on client timelines." }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#2A2A2A] transition-colors duration-300"
                 >
                   <Zap className="w-5 h-5 text-emerald-500 mb-4" />
                   <h3 className="font-semibold mb-2 text-slate-900 dark:text-white">{item.title}</h3>
                   <p className="text-slate-500 dark:text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
                 </motion.div>
               ))}
             </div>
          </div>
        </section>

        {/* Section 8: CTA */}
        <section className="py-32 relative overflow-hidden bg-slate-900 dark:bg-[#0A0A0A]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-900/0 to-slate-900/0 dark:from-emerald-900/20 dark:via-transparent dark:to-transparent"></div>
          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl lg:text-6xl font-light font-serif mb-8 text-white">
              Ready to raise your rates?
            </motion.h2>
            <motion.button 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              onClick={onStart}
              className="px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0F0F0F] font-bold text-lg transition-colors flex items-center gap-2 mx-auto"
            >
              Start using RateCheck Free
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </section>
        
      </main>
      
      <footer className="py-8 bg-slate-950 dark:bg-[#050505] text-slate-500 dark:text-neutral-500 text-center text-sm transition-colors duration-300">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
           <span>&copy; {new Date().getFullYear()} RateCheck Pro. All rights reserved.</span>
           <div className="flex gap-6 text-xs uppercase tracking-widest">
             <span className="hover:text-white cursor-pointer">Privacy</span>
             <span className="hover:text-white cursor-pointer">Terms</span>
           </div>
         </div>
      </footer>
    </div>
  );
}