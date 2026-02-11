import React from 'react';
import { X, Check } from 'lucide-react';

const ProblemSolutionSection = () => {
  const problems = [
    {
      problem: 'Hagynak fúrási port, piszokot mindenhol.',
      solution: 'Ipari porszívóval dolgozunk, és úgy hagyjuk ott a lakást, ahogy találtuk.'
    },
    {
      problem: 'Heteket kell várni a szerelőre.',
      solution: '48 órán belül visszahívunk, és 10 napon belül telepítünk.'
    },
    {
      problem: 'Elromlik és nem jönnek ki javítani.',
      solution: 'Minden munkánkra és az általunk hozott gépekre teljes körű garanciát vállalunk.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Elég volt a{' '}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              rossz tapasztalatokból
            </span>
            ?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Tudunk azokról a problémákról, amikkel találkoztál más szerelőknél. 
            Nálunk másképp működnek a dolgok.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((item, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Problem section */}
              <div className="mb-8 pb-8 border-b border-slate-200">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <X className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-red-500 uppercase tracking-wide mb-2">
                      Régi probléma
                    </p>
                    <p className="text-slate-700 font-medium leading-relaxed">
                      {item.problem}
                    </p>
                  </div>
                </div>
              </div>

              {/* Solution section */}
              <div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">
                      Klima97 megoldás
                    </p>
                    <p className="text-slate-800 font-semibold leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#4A9FD8]/20 to-transparent rounded-2xl -z-10 group-hover:scale-150 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-[#4A9FD8] to-[#3B7EA8] text-white px-8 py-6 rounded-2xl shadow-xl">
            <div className="text-left">
              <p className="text-2xl font-bold mb-1">Próbáld ki te is!</p>
              <p className="text-slate-100">Több ezer elégedett ügyfél bizalma bizonyít.</p>
            </div>
            <button 
              onClick={() => document.getElementById('kapcsolat')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-[#4A9FD8] px-6 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Kérek ajánlatot
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
