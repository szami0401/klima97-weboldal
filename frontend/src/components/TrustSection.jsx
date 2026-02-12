import React from 'react';
import { Shield, Award, ThumbsUp } from 'lucide-react';
import { contactInfo, brands } from '../data/mockData';

const TrustSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust badges */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ThumbsUp className="w-8 h-8 text-emerald-600" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-2">200+</h4>
            <p className="text-slate-600">Elégedett ügyfél</p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-[#4A9FD8]" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-2">5+ év</h4>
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
