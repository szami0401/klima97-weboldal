import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { contactInfo } from '../data/mockData';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.phone || !formData.city) {
      toast.error('Kérjük, töltsd ki az összes kötelező mezőt!');
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to Formspree
      const response = await fetch('https://formspree.io/f/mwvnvrvo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          city: formData.city,
          message: formData.message || 'Nincs további üzenet',
          _subject: `Új kapcsolatfelvétel: ${formData.name} - ${formData.city}`
        })
      });

      if (response.ok) {
        toast.success('Köszönjük az érdeklődést! 48 órán belül felvesszük veled a kapcsolatot!');
        setFormData({ name: '', phone: '', city: '', message: '' });
      } else {
        throw new Error('Hiba történt az üzenet küldése közben');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Hiba történt az üzenet küldése közben. Kérjük, próbáld újra vagy hívj minket!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="kapcsolat" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Kérj ingyenes árajánlatot!
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ne várja meg a kánikulát! Kérjen időpontot az ingyenes felmérésre még ma, 
            és élvezze a tökéletes hőmérsékletet otthonában.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Töltsd ki az űrlapot
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                  Név *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-[#4A9FD8] focus:outline-none transition-colors"
                  placeholder="Teljes neved"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                  Telefonszám *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-[#4A9FD8] focus:outline-none transition-colors"
                  placeholder="+36 20 123 4567"
                  required
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-semibold text-slate-700 mb-2">
                  Település *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-[#4A9FD8] focus:outline-none transition-colors"
                  placeholder="pl. Budapest, Dunakeszi"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Rövid üzenet (opcionális)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-[#4A9FD8] focus:outline-none transition-colors resize-none"
                  placeholder="Miben segíthetünk? (pl. új klíma telepítés, karbantartás, gázfűtés kiváltása)"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#FF6B4A] to-[#FF8C6B] text-white py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-[#FF6B4A]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  'Küldés...'
                ) : (
                  <>
                    Ingyenes felmérést kérek
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>

              <p className="text-sm text-slate-500 text-center">
                48 órán belül felvesszük veled a kapcsolatot!
              </p>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            {/* Phone numbers */}
            <div className="bg-gradient-to-br from-[#4A9FD8] to-[#3B7EA8] rounded-3xl p-8 text-white shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-3">Hívj minket</h4>
                  <div className="space-y-2">
                    <a 
                      href={`tel:${contactInfo.phones[0].replace(/\s/g, '')}`}
                      className="block text-xl font-bold hover:text-blue-100 transition-colors"
                    >
                      {contactInfo.phones[0]}
                    </a>
                    <a 
                      href={`tel:${contactInfo.phones[1].replace(/\s/g, '')}`}
                      className="block text-xl font-bold hover:text-blue-100 transition-colors"
                    >
                      {contactInfo.phones[1]}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FF6B4A]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#FF6B4A]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 mb-2">Email</h4>
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="text-[#4A9FD8] font-semibold hover:text-[#3B7EA8] transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 mb-2">Szolgáltatási terület</h4>
                  <p className="text-slate-600">
                    {contactInfo.location} és Pest megye területén
                  </p>
                </div>
              </div>
            </div>

            {/* Opening hours */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-[#4A9FD8]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-slate-900 mb-3">Nyitvatartás</h4>
                  <div className="space-y-2 text-slate-600">
                    <div className="flex justify-between">
                      <span className="font-medium">Hétfő - Péntek:</span>
                      <span>{contactInfo.openingHours.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Szombat:</span>
                      <span>{contactInfo.openingHours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Vasárnap:</span>
                      <span>{contactInfo.openingHours.sunday}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
