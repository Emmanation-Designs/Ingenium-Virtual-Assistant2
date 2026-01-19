
import React from 'react';

const Aim: React.FC = () => {
  return (
    <section id="aim" className="py-32 bg-brand-slate relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full border-x border-white/5 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-12">
          <div className="w-20 h-20 bg-brand rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-brand/40 mb-8 rotate-3">
            <i className="fa-solid fa-bullseye text-white text-4xl"></i>
          </div>
          <h2 className="text-white font-black text-sm uppercase tracking-[0.3em] mb-4">Our Core Objective</h2>
        </div>
        
        <div className="relative">
          <div className="absolute -top-10 -left-10 text-brand/10 text-[15rem] font-black pointer-events-none select-none">“</div>
          <p className="text-3xl sm:text-5xl font-black text-white leading-tight italic">
            Empowering global leaders to focus on <span className="text-brand">growth</span> while we deliver <span className="underline decoration-brand decoration-8 underline-offset-8">operational excellence</span> across time zones.
          </p>
          <div className="absolute -bottom-20 -right-10 text-brand/10 text-[15rem] font-black pointer-events-none select-none">”</div>
        </div>
      </div>
    </section>
  );
};

export default Aim;
