import React from 'react';
import { workProcess } from '../data/mockData';

const WorkProcessSection = () => {
  return (
    <section id="folyamat" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Így dolgozunk
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Átlátható folyamat, professzionális kivitelezés – lépésről lépésre
          </p>
        </div>

        <div className="relative">
          {/* Desktop timeline */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#4A9FD8] via-[#FF6B4A] to-[#4A9FD8]"></div>

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {workProcess.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Step number circle */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold shadow-xl z-10 relative ${
                      index % 2 === 0 
                        ? 'bg-gradient-to-br from-[#4A9FD8] to-[#3B7EA8] text-white' 
                        : 'bg-gradient-to-br from-[#FF6B4A] to-[#FF8C6B] text-white'
                    }`}>
                      {step.step}
                    </div>
                    {/* Glow effect */}
                    <div className={`absolute inset-0 rounded-full blur-xl opacity-50 ${
                      index % 2 === 0 ? 'bg-[#4A9FD8]' : 'bg-[#FF6B4A]'
                    }`}></div>
                  </div>
                </div>

                {/* Content card */}
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:-translate-y-2">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Mobile connector line */}
                {index < workProcess.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-1 h-8 bg-gradient-to-b from-[#4A9FD8] to-[#FF6B4A]"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom assurance */}
        <div className="mt-16 bg-gradient-to-r from-slate-50 to-blue-50 rounded-3xl p-8 md:p-12 text-center border border-slate-200">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Garantált minőség és átláthatóság
          </h3>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-6">
            Minden lépésről folyamatosan tájékoztatunk, és csak akkor számlázzuk ki a munkát, 
            ha te is elégedett vagy az eredménnyel.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Fix ár</p>
                <p className="text-sm text-slate-600">Nincs plusz költség</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Tiszta munka</p>
                <p className="text-sm text-slate-600">Ipari porszívóval</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Garancia</p>
                <p className="text-sm text-slate-600">Munkára és gépre</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcessSection;
