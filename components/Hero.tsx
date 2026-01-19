
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative bg-brand-slate min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Dynamic background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand opacity-10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand opacity-5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand"></span>
            </span>
            <span className="text-white/80 text-sm font-bold tracking-wide">Beyond Limits, Across Continents</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Ingenium <span className="text-brand">Virtual Assistant</span>
          </h1>
          
          <p className="text-xl sm:text-3xl font-medium text-white/60 mb-10 max-w-3xl mx-auto">
            Beyond Limits, Across Continents. <br className="hidden sm:block" />
            Where Talent Meets Inventive Thought.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
            <button 
              onClick={(e) => scrollToSection(e, '#services')}
              className="px-10 py-5 bg-brand text-white font-black rounded-2xl shadow-2xl shadow-brand/30 hover:bg-brand-dark transition-all transform hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto text-lg"
            >
              Start Your Project
            </button>
            <button 
              onClick={(e) => scrollToSection(e, '#about')}
              className="px-10 py-5 bg-white/10 text-white font-black rounded-2xl border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all w-full sm:w-auto text-lg"
            >
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-white/10">
            <div>
              <p className="text-brand text-3xl font-black mb-1">100+</p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Global Clients</p>
            </div>
            <div>
              <p className="text-brand text-3xl font-black mb-1">50+</p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Countries</p>
            </div>
            <div>
              <p className="text-brand text-3xl font-black mb-1">24/7</p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Global Support</p>
            </div>
            <div>
              <p className="text-brand text-3xl font-black mb-1">99%</p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;