import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { contactInfo } from '../data/mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo and description */}
          <div className="lg:col-span-1">
            <img 
              src="https://customer-assets.emergentagent.com/job_hutes-fuzites/artifacts/g3dqn3nq_klima97-logo.png" 
              alt="Klima97" 
              className="h-16 w-auto mb-4"
            />
            <p className="text-slate-400 leading-relaxed mb-4">
              Professzionális klímaszerelés és karbantartás Budapesten és Pest megyében. 
              Megbízhatóság és minőség évek óta.
            </p>
            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-400 mb-1">F-gáz azonosító:</p>
              <p className="text-sm font-bold text-[#4A9FD8]">{contactInfo.fgasId}</p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Gyors menü</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('szolgaltatasok')}
                  className="text-slate-400 hover:text-[#4A9FD8] transition-colors"
                >
                  Szolgáltatások
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('folyamat')}
                  className="text-slate-400 hover:text-[#4A9FD8] transition-colors"
                >
                  Hogyan dolgozunk
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('velemenyek')}
                  className="text-slate-400 hover:text-[#4A9FD8] transition-colors"
                >
                  Vélemények
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('gyik')}
                  className="text-slate-400 hover:text-[#4A9FD8] transition-colors"
                >
                  GYIK
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('kapcsolat')}
                  className="text-slate-400 hover:text-[#4A9FD8] transition-colors"
                >
                  Kapcsolat
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Szolgáltatások</h3>
            <ul className="space-y-3 text-slate-400">
              <li>Klímaszerelés</li>
              <li>Klíma karbantartás</li>
              <li>Gázfűtés kiváltása</li>
              <li>Klímatisztítás</li>
              <li>Klíma javítás</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Kapcsolat</h3>
            <ul className="space-y-4">
              <li>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#4A9FD8] flex-shrink-0 mt-1" />
                  <div className="space-y-1">
                    <a 
                      href={`tel:${contactInfo.phones[0].replace(/\s/g, '')}`}
                      className="block text-slate-300 hover:text-white transition-colors"
                    >
                      {contactInfo.phones[0]}
                    </a>
                    <a 
                      href={`tel:${contactInfo.phones[1].replace(/\s/g, '')}`}
                      className="block text-slate-300 hover:text-white transition-colors"
                    >
                      {contactInfo.phones[1]}
                    </a>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#FF6B4A] flex-shrink-0" />
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                  <span className="text-slate-300">
                    {contactInfo.location} és Pest megye
                  </span>
                </div>
              </li>
            </ul>

            {/* Social media - placeholder */}
            <div className="flex gap-3 mt-6">
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#4A9FD8] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#FF6B4A] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {currentYear} Klima97. Minden jog fenntartva.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Adatvédelem</a>
              <a href="#" className="hover:text-white transition-colors">ÁSZF</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
