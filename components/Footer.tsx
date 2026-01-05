import React from 'react';
import { CONTACT_INFO, LOGO_URL } from '../constants';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram,  } from 'lucide-react';
import { FaTiktok } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          
          {/* Brand & Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-paradise-sand">
                  <img src={/logo.jpg/.test(window.location.href) ? LOGO_URL : '/logo.jpg'} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-bold text-white">
                PARADISE <span className="text-paradise-sand">VOYAGE</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Votre agence de voyage de confiance. Nous transformons vos rêves d'évasion en réalité avec un service premium et sur mesure.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/people/paradise-voyage/61573092727559/" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-paradise-teal hover:text-white transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/paradisevoyage15/" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="https://www.tiktok.com/@paradisevoyage1?lang=fr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300" aria-label="TikTok" >
                <FaTiktok size={20} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-paradise-sand">Nos Coordonnées</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-300">
                <MapPin className="text-paradise-teal mt-1 flex-shrink-0" size={20} />
                <a
                  href="https://www.google.com/maps/place/Paradise+Voyage/@36.7431842,4.3702246,338m/data=!3m1!1e3!4m6!3m5!1s0x128da785f23b9cf3:0x59fa0142d6c92b86!8m2!3d36.7430498!4d4.3701692!16s%2Fg%2F11x7633cll?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="Ouvrir Paradise Voyage sur Google Maps"
                >
                  {CONTACT_INFO.address}
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <Phone className="text-paradise-teal mt-1 flex-shrink-0" size={20} />
                <div className="flex flex-col">
                  {Array.isArray(CONTACT_INFO.phone) ? (
                    CONTACT_INFO.phone.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">{p}</a>
                    ))
                  ) : (
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <Mail className="text-paradise-teal flex-shrink-0" size={20} />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <Clock className="text-paradise-teal mt-1 flex-shrink-0" size={20} />
                <div className="flex flex-col">
                  {Array.isArray(CONTACT_INFO.hours) ? (
                    CONTACT_INFO.hours.map((h, i) => (
                      <span key={i} className="text-slate-300">{h}</span>
                    ))
                  ) : (
                    <span className="text-slate-300">{CONTACT_INFO.hours}</span>
                  )}
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="w-full h-64 rounded-2xl overflow-hidden shadow-lg border border-slate-700">
            <iframe 
              src="https://www.google.com/maps?q=36.7430498,4.3701692&z=17&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Agence Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Paradise Voyage. Tous droits réservés. Designed by Degitalina(IOUSSAIDENE LINA)</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;