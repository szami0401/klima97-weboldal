import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X } from 'lucide-react';
import { contactInfo } from '../data/mockData';

const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      {/* Top bar - contact info */}
      <div className={`border-b transition-all duration-300 ${
        scrolled ? 'border-slate-200' : 'border-white/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between py-2 text-sm">
            <div className="flex items-center gap-4 flex-wrap">
              <a 
                href={`tel:${contactInfo.phones[0].replace(/\s/g, '')}`}
                className="flex items-center gap-1 text-slate-600 hover:text-[#FF6B4A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{contactInfo.phones[0]}</span>
              </a>
              <a 
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-1 text-slate-600 hover:text-[#FF6B4A] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{contactInfo.email}</span>
              </a>
            </div>
            <div className="text-slate-600 text-xs sm:text-sm">
              H-P: {contactInfo.openingHours.weekdays} | Szo: {contactInfo.openingHours.saturday}
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_hutes-fuzites/artifacts/g3dqn3nq_klima97-logo.png" 
              alt="Klima97" 
              className="h-12 sm:h-14 w-auto transition-transform hover:scale-105"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('szolgaltatasok')}
              className="text-slate-700 hover:text-[#4A9FD8] font-medium transition-colors"
            >
              Szolgáltatások
            </button>
            <button 
              onClick={() => scrollToSection('folyamat')}
              className="text-slate-700 hover:text-[#4A9FD8] font-medium transition-colors"
            >
              Hogyan dolgozunk
            </button>
            <button 
              onClick={() => scrollToSection('velemenyek')}
              className="text-slate-700 hover:text-[#4A9FD8] font-medium transition-colors"
            >
              Vélemények
            </button>
            <button 
              onClick={() => scrollToSection('gyik')}
              className="text-slate-700 hover:text-[#4A9FD8] font-medium transition-colors"
            >
              GYIK
            </button>
            <button 
              onClick={() => scrollToSection('kapcsolat')}
              className="bg-gradient-to-r from-[#4A9FD8] to-[#3B7EA8] text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Kapcsolat
            </button>
          </nav>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
            <button 
              onClick={() => scrollToSection('szolgaltatasok')}
              className="text-left text-slate-700 hover:text-[#4A9FD8] font-medium py-2 transition-colors"
            >
              Szolgáltatások
            </button>
            <button 
              onClick={() => scrollToSection('folyamat')}
              className="text-left text-slate-700 hover:text-[#4A9FD8] font-medium py-2 transition-colors"
            >
              Hogyan dolgozunk
            </button>
            <button 
              onClick={() => scrollToSection('velemenyek')}
              className="text-left text-slate-700 hover:text-[#4A9FD8] font-medium py-2 transition-colors"
            >
              Vélemények
            </button>
            <button 
              onClick={() => scrollToSection('gyik')}
              className="text-left text-slate-700 hover:text-[#4A9FD8] font-medium py-2 transition-colors"
            >
              GYIK
            </button>
            <button 
              onClick={() => scrollToSection('kapcsolat')}
              className="bg-gradient-to-r from-[#4A9FD8] to-[#3B7EA8] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 text-center"
            >
              Kapcsolat
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
