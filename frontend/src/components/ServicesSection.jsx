import React from 'react';
import { Snowflake, Zap, Wrench, Settings, ArrowRight } from 'lucide-react';
import { services } from '../data/mockData';

const iconMap = {
  snowflake: Snowflake,
  zap: Zap,
  wrench: Wrench,
  tool: Settings
};

const ServicesSection = () => {
  const scrollToContact = () => {
    document.getElementById('kapcsolat')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="szolgaltatasok" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Szolgáltatásaink
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Professzionális klímamegoldások otthonodba – telepítéstől a karbantartásig
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isPopular = service.isPopular;
            
            return (
              <div 
                key={service.id}
                className={`group relative bg-white rounded-3xl p-8 transition-all duration-300 hover:-translate-y-3 ${
                  isPopular 
                    ? 'shadow-2xl lg:scale-105 border-2 border-[#4A9FD8]' 
                    : 'shadow-lg hover:shadow-2xl'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#FF6B4A] to-[#FF8C6B] text-white px-4 py-1 rounded-full text-sm font-bold">
                    Legnépszerűbb
                  </div>
                )}

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                  isPopular 
                    ? 'bg-gradient-to-br from-[#FF6B4A] to-[#FF8C6B]' 
                    : 'bg-gradient-to-br from-[#4A9FD8] to-[#3B7EA8]'
                }`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      </div>
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={scrollToContact}
                  className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 group ${
                    isPopular
                      ? 'bg-gradient-to-r from-[#FF6B4A] to-[#FF8C6B] text-white hover:shadow-lg hover:shadow-[#FF6B4A]/30'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Részletek
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Decorative element */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[#4A9FD8]/10 to-transparent rounded-3xl -z-10"></div>
              </div>
            );
          })}
        </div>

        {/* Service image */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.pexels.com/photos/6471911/pexels-photo-6471911.jpeg"
            alt="Professzionális klímaszerelés"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 flex items-center">
            <div className="max-w-3xl px-12">
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Precíz munka, professzionális eredmény
              </h3>
              <p className="text-xl text-slate-200 mb-6">
                F-gáz minősített szakembereink gondoskodnak arról, hogy minden részlet tökéletes legyen.
              </p>
              <button 
                onClick={scrollToContact}
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-100 transition-colors inline-flex items-center gap-2"
              >
                Kérj árajánlatot most
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
