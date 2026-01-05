import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, LOGO_URL } from '../constants';

type HeaderProps = {
  onAdminClick: () => void;
};

const Header: React.FC<HeaderProps> = ({ onAdminClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo Section */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-paradise-sand group-hover:scale-105 transition-transform duration-300">
            <img 
              src={/logo.jpg/.test(window.location.href) ? LOGO_URL : '/logo.jpg'} 
              alt="Paradise Voyage Logo" 
              className="object-cover w-full h-full" 
              loading="lazy" 
            />
          </div>
          <span className={`text-xl md:text-2xl font-bold tracking-tight ${isScrolled ? 'text-paradise-dark' : 'text-white'}`}>
            PARADISE <span className="text-paradise-sand">VOYAGE</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`font-medium transition-colors duration-200 hover:text-paradise-sand ${
                isScrolled ? 'text-slate-700' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="px-6 py-2 bg-paradise-teal text-white rounded-full font-medium shadow-lg hover:bg-paradise-dark transition-colors duration-300 transform hover:-translate-y-0.5"
          >
            Devis Gratuit
          </a>
          {/* 👉 Bouton Admin */}
          <button
            onClick={onAdminClick}
            className="px-6 py-2 bg-gray-300 text-slate-800 rounded-full font-medium shadow-lg hover:bg-black hover:text-white transition-colors duration-300 transform hover:-translate-y-0.5"
          >
            Admin
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-paradise-sand"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} color={isScrolled ? '#0f3d3e' : 'white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 flex flex-col p-6 gap-4 md:hidden animate-fade-in-down">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium text-slate-700 hover:text-paradise-teal"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="w-full text-center py-3 bg-paradise-teal text-white rounded-xl font-bold mt-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Demander un devis
          </a>
          {/* 👉 Bouton Admin mobile */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onAdminClick();
            }}
            className="w-full text-center py-3 bg-gray-300 text-slate-800 rounded-xl font-bold mt-2 hover:bg-black hover:text-white"
          >
            Admin
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;

