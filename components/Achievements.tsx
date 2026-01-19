import React, { useState } from 'react';

interface Achievement {
  stat: string;
  label: string;
  description: string;
  icon: string;
}

interface Category {
  id: string;
  label: string;
  achievements: Achievement[];
}

const Achievements: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ops');

  const categories: Category[] = [
    {
      id: 'ops',
      label: 'Operational Excellence',
      achievements: [
        {
          stat: '45%',
          label: 'Efficiency Gains',
          description: 'Achieved through streamlined digital transformations and automated workflows.',
          icon: 'fa-chart-line'
        },
        {
          stat: '60%',
          label: 'Cost Reduction',
          description: 'Significant reduction in operational overhead for customer success teams.',
          icon: 'fa-vault'
        },
        {
          stat: '12+',
          label: 'Time Zones',
          description: 'Seamless coordination for global operations across continents.',
          icon: 'fa-globe'
        }
      ]
    },
    {
      id: 'sectors',
      label: 'Strategic Sectors',
      achievements: [
        {
          stat: '22%',
          label: 'Yield Increase',
          description: 'Growth in crop yields across sustainable agri-supply chains.',
          icon: 'fa-leaf'
        },
        {
          stat: '$50M+',
          label: 'Portfolio Value',
          description: 'Successful management of high-value global real estate assets.',
          icon: 'fa-building-circle-check'
        }
      ]
    },
    {
      id: 'growth',
      label: 'Growth & Scale',
      achievements: [
        {
          stat: '3x',
          label: 'Higher Engagement',
          description: 'Triple the engagement from refreshed, data-driven digital marketing strategies.',
          icon: 'fa-rocket'
        },
        {
          stat: '$8M+',
          label: 'Project Delivery',
          description: 'On-time, on-budget delivery of multi-million-dollar global projects.',
          icon: 'fa-briefcase'
        }
      ]
    }
  ];

  return (
    <section id="achievements" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-brand/10 rounded-full mb-6">
            <span className="text-brand font-black text-sm uppercase tracking-widest">Our Impact</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-brand-slate mb-6">Measurable Outcomes</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            We partner with leaders worldwide to deliver tangible results. These anonymized achievements reflect our commitment to excellence.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                activeTab === cat.id 
                ? 'bg-brand text-white shadow-xl shadow-brand/20' 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]">
          {categories.find(c => c.id === activeTab)?.achievements.map((item, idx) => (
            <div 
              key={idx}
              className="group p-10 rounded-[3rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-brand group-hover:text-white transition-colors duration-500">
                <i className={`fa-solid ${item.icon} text-2xl text-brand group-hover:text-white`}></i>
              </div>
              <div className="text-5xl font-black text-brand-slate mb-2 group-hover:text-brand transition-colors">
                {item.stat}
              </div>
              <h3 className="text-xl font-black text-brand-slate mb-4 uppercase tracking-tight">
                {item.label}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-[2.5rem] bg-brand-slate text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
          <p className="relative z-10 text-white/60 text-sm font-bold max-w-3xl mx-auto">
            * These results represent average client outcomes across our portfolio of global partnerships in 2023-2024.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;