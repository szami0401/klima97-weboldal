import React from 'react';
import { ArrowRight, Shield, Clock, CheckCircle } from 'lucide-react';
import { winterPromotion } from '../data/mockData';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('kapcsolat');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1631679706909-1844bbd07221"
          alt="Modern home comfort"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-[#4A9FD8]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-[#FF6B4A]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-white">
            {/* Winter promotion badge */}
            {winterPromotion.active && (
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B4A] to-[#FF8C6B] text-white px-5 py-2 rounded-full text-sm font-bold mb-6 animate-bounce">
                <span>🎉</span>
                <span>{winterPromotion.title}: {winterPromotion.discount} KEDVEZMÉNY</span>
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Klímaszerelés és karbantartás{' '}
              <span className="bg-gradient-to-r from-[#4A9FD8] to-[#FF6B4A] bg-clip-text text-transparent">
                Budapesten és Pest megyében
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-slate-300 mb-4">
              Akár 5 év garanciával, akár 1 héten belül!
            </p>

            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Megbízható hűtés-fűtés megoldások rejtett költségek nélkül. 
              Ingyenes helyszíni felmérés és tiszta munkavégzés.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#4A9FD8]/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#4A9FD8]" />
                </div>
                <div>
                  <p className="font-semibold">5 év garancia</p>
                  <p className="text-sm text-slate-400">Prémium gépekre</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#FF6B4A]/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#FF6B4A]" />
                </div>
                <div>
                  <p className="font-semibold">1-10 napon belül</p>
                  <p className="text-sm text-slate-400">Gyors telepítés</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="font-semibold">Fix árak</p>
                  <p className="text-sm text-slate-400">Nincs meglepetés</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToContact}
                className="group bg-gradient-to-r from-[#FF6B4A] to-[#FF8C6B] text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#FF6B4A]/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Ingyenes felmérést kérek!
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a 
                href="#arlista"
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Téli árlistánk
              </a>
            </div>
          </div>

          {/* Right content - Team photo */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Glassmorphism card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
                <img 
                  src="https://customer-assets.emergentagent.com/job_hutes-fuzites/artifacts/guzg5y13_klima97-csapatfoto.png"
                  alt="Klima97 szakértői csapat"
                  className="rounded-2xl shadow-xl w-full"
                />
                <div className="mt-6 text-center">
                  <p className="text-white text-lg font-semibold mb-2">
                    Profi csapatunk a szolgálatodban
                  </p>
                  <p className="text-slate-300 text-sm">
                    F-gáz minősítéssel és többéves tapasztalattal
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-emerald-400 to-emerald-600 text-white px-6 py-3 rounded-2xl shadow-xl transform rotate-3 hover:rotate-0 transition-transform">
                <p className="font-bold text-sm">48 órán belül</p>
                <p className="text-xs">visszahívunk!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
