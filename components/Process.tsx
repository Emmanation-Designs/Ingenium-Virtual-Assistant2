
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Initial Briefing',
      description: 'We start by understanding your unique operational challenges and goals through a deep-dive consultation.',
      icon: 'fa-comments-dollar'
    },
    {
      number: '02',
      title: 'Talent Pairing',
      description: 'We match your project with a dedicated specialist who possesses the exact skills and creative edge needed.',
      icon: 'fa-user-gear'
    },
    {
      number: '03',
      title: 'Seamless Execution',
      description: 'Your project comes to life with regular updates and a focus on exceeding your quality expectations.',
      icon: 'fa-rocket'
    }
  ];

  return (
    <section id="process" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <div className="inline-block px-4 py-1.5 bg-brand/10 rounded-full mb-6">
            <span className="text-brand font-black text-sm uppercase tracking-widest">Our Methodology</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-brand-slate mb-6">How We Work</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            A streamlined approach to virtual assistance that ensures precision, quality, and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="group relative">
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-slate-100 -translate-x-12 z-0"></div>
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-brand/5 rounded-full flex items-center justify-center mb-8 border-4 border-white shadow-xl group-hover:bg-brand group-hover:scale-110 transition-all duration-500">
                  <i className={`fa-solid ${step.icon} text-3xl text-brand group-hover:text-white`}></i>
                </div>
                
                <span className="text-6xl font-black text-slate-50 mb-2 select-none group-hover:text-brand/5 transition-colors">{step.number}</span>
                <h3 className="text-2xl font-black text-brand-slate mb-4">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
