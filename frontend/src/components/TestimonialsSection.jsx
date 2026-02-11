import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';

const TestimonialsSection = () => {
  return (
    <section id="velemenyek" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Mit mondanak ügyfeleink?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Valódi vélemények valódi emberektől – ez a legfontosabb visszajelzés számunkra
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="relative bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-[#4A9FD8]/10 rounded-full flex items-center justify-center">
                <Quote className="w-6 h-6 text-[#4A9FD8]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-slate-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author info */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                <div>
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">{testimonial.date}</p>
                </div>
              </div>

              {/* Decorative gradient */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#4A9FD8] to-[#FF6B4A] rounded-b-3xl"></div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center bg-gradient-to-r from-slate-50 to-blue-50 rounded-3xl p-8 md:p-12 border border-slate-200">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Te is csatlakozz elégedett ügyfeleinkhez!
          </h3>
          <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
            Kérj ingyenes árajánlatot, és tapasztald meg te is a professzionális klímaszerelés élményét.
          </p>
          <button 
            onClick={() => document.getElementById('kapcsolat')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-[#4A9FD8] to-[#3B7EA8] text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-[#4A9FD8]/30 transition-all duration-300 hover:scale-105"
          >
            Ingyenes felmérés
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
