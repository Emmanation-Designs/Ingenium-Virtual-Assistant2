import React, { useState, useEffect, useRef } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Results', href: '#achievements' },
    { name: 'Services', href: '#services' },
    { name: 'Clients', href: '#testimonials' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    navLinks.forEach(link => {
      const id = link.href.replace('#', '');
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const footer = document.getElementById('footer');
    if (footer) observer.observe(footer);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a 
              href="#home" 
              onClick={(e) => scrollToSection(e, '#home')}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-12 h-12 flex items-center justify-center transition-transform group-hover:scale-105">
                {/* Fixed relative path and ensured no filters affect logo color */}
                <img 
                  src="./logo.svg" 
                  alt="Ingenium Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className={`font-extrabold text-xl tracking-tight transition-colors duration-500 ${isScrolled || isMenuOpen ? 'text-brand-slate' : 'text-white'}`}>
                  Ingenium
                </span>
                <span className={`text-[10px] font-bold tracking-[0.2em] uppercase opacity-70 transition-colors duration-500 ${isScrolled || isMenuOpen ? 'text-brand' : 'text-brand-light'}`}>
                  Virtual Assistant
                </span>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`group relative py-2 font-bold text-sm tracking-wide transition-all ${
                    isScrolled 
                      ? (isActive ? 'text-brand' : 'text-brand-slate hover:text-brand') 
                      : (isActive ? 'text-brand' : 'text-white hover:text-brand-light')
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  <div className={`absolute -bottom-1 left-0 h-1 bg-brand transition-all duration-300 ease-out rounded-full ${
                    isActive ? 'w-6 opacity-100' : 'w-0 opacity-0'
                  } group-hover:w-full group-hover:opacity-100`}></div>
                </a>
              );
            })}
            <a 
              href="#services"
              onClick={(e) => scrollToSection(e, '#services')}
              className="px-6 py-2.5 bg-brand text-white font-bold rounded-full hover:bg-brand-dark transition-all hover:shadow-lg hover:shadow-brand/30 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isScrolled || isMenuOpen ? 'text-brand-slate bg-brand/5' : 'text-white bg-white/10'
              }`}
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden absolute w-full bg-white border-b border-slate-100 transition-all duration-500 ease-in-out ${
        isMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
      }`}>
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`flex items-center justify-between px-4 py-4 text-base font-bold rounded-xl transition-all ${
                  isActive ? 'text-brand bg-brand/5' : 'text-brand-slate hover:text-brand hover:bg-brand/5'
                }`}
              >
                <span>{link.name}</span>
                {isActive && <div className="w-1.5 h-6 bg-brand rounded-full"></div>}
              </a>
            );
          })}
          <div className="px-4 pt-4">
            <a 
              href="#services"
              onClick={(e) => scrollToSection(e, '#services')}
              className="block w-full text-center py-4 bg-brand text-white font-bold rounded-xl shadow-lg shadow-brand/20"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;