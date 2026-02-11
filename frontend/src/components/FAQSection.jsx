import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { faqs } from '../data/mockData';

const FAQSection = () => {
  return (
    <section id="gyik" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Gyakran ismételt kérdések
          </h2>
          <p className="text-xl text-slate-600">
            Minden, amit tudnod kell a klímaszerelésről
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.id} value={`item-${faq.id}`}>
                <AccordionTrigger className="text-left text-lg font-semibold text-slate-900 hover:text-[#4A9FD8] transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Additional help */}
        <div className="mt-12 text-center bg-gradient-to-r from-[#4A9FD8] to-[#3B7EA8] text-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-3">Nem találtad a választ?</h3>
          <p className="text-blue-100 mb-6">
            Hívj minket bizalommal, szívesen válaszolunk minden kérdésedre!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+36208064197"
              className="bg-white text-[#4A9FD8] px-6 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors"
            >
              +36 20 806 4197
            </a>
            <a 
              href="tel:+36308147227"
              className="bg-white text-[#4A9FD8] px-6 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors"
            >
              +36 30 814 7227
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
