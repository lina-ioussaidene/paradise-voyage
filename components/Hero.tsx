import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop" 
          alt="Beautiful Travel Destination" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-block mb-4 px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-paradise-sand font-medium text-sm tracking-wide uppercase">
            L'aventure commence ici
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Voyagez en toute sérénité avec <span className="text-paradise-sand">Paradise Voyage</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
            Votre partenaire privilégié pour des voyages sur mesure, 
            <br className="hidden md:block" /> 
            organisés avec passion et professionnalisme.
          </p>
          
          <motion.a 
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-paradise-sand text-paradise-dark text-lg font-bold rounded-full shadow-[0_0_20px_rgba(212,163,115,0.5)] hover:bg-white transition-colors duration-300"
          >
            Demander un devis
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 z-10 text-white cursor-pointer"
        onClick={() => {
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;