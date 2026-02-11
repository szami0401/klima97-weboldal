import React from 'react';
import { Shield, Award, ThumbsUp } from 'lucide-react';
import { contactInfo, brands } from '../data/mockData';

const TrustSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* F-gas certification */}
        <div className="bg-gradient-to-r from-[#4A9FD8] to-[#3B7EA8] rounded-3xl p-8 md:p-12 text-white mb-16 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                <Shield className="w-5 h-5" />
                <span className="font-semibold">Hivatalos F-gáz minősítés</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Biztonság és szakértelem
              </h3>
              <p className="text-lg text-blue-100 mb-6">
                F-gáz minősített szakembereink rendelkeznek a szükséges engedélyekkel 
                és tapasztalattal a legmodernebb klímarendszerek telepítéséhez és karbantartásához.
              </p>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 inline-block">
                <p className="text-sm font-semibold mb-1">F-gáz azonosító:</p>
                <p className="text-3xl font-bold tracking-wider">{contactInfo.fgasId}</p>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1729183672500-46c52a897de5"
                alt="Professzionális telepítés"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ThumbsUp className="w-8 h-8 text-emerald-600" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-2">2000+</h4>
            <p className="text-slate-600">Elégedett ügyfél</p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-[#4A9FD8]" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-2">8+ év</h4>
            <p className="text-slate-600">Szakmai tapasztalat</p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#FF6B4A]" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-2">5 év</h4>
            <p className="text-slate-600">Garancia prémium gépekre</p>
          </div>
        </div>

        {/* Brand logos */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-8">
            Csak megbízható márkákkal dolgozunk
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {brands.map((brand, index) => (
              <div 
                key={index}
                className="text-slate-700 font-bold text-xl md:text-2xl hover:text-[#4A9FD8] transition-colors px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md"
              >
                {brand}
              </div>
            ))}
          </div>
          <p className="text-center text-slate-600 mt-8 max-w-2xl mx-auto">
            Megfizethető és prémium kategóriájú klímák széles választéka. 
            Segítünk kiválasztani a legjobb megoldást otthonodba!
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
