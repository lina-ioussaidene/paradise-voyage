import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const REASONS = [
  "Accompagnement personnalisé de A à Z",
  "Solutions adaptées à votre budget",
  "Réseau de partenaires fiables",
  "Service client réactif et disponible"
];

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -left-20 top-40 w-64 h-64 bg-paradise-sand/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                {/* Image Side */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-1/2 relative"
                >
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                        <img 
                            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" 
                            alt="Plage paradisiaque" 
                            className="w-full h-auto object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark/60 to-transparent flex items-end p-8">
                             <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg max-w-xs">
                                <p className="text-paradise-dark font-bold text-lg">Satisfaction Garantie</p>
                                <div className="flex text-paradise-sand mt-1">★★★★★</div>
                                <p className="text-xs text-slate-500 mt-2">Des milliers de voyageurs nous font confiance chaque année.</p>
                             </div>
                        </div>
                    </div>
                    {/* Decorative square */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-paradise-teal -z-10 rounded-3xl opacity-20"></div>
                </motion.div>

                {/* Text Side */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-1/2"
                >
                    <h2 className="text-paradise-sand font-semibold tracking-wider uppercase mb-3">Pourquoi nous ?</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-paradise-dark mb-8 leading-tight">
                        L'excellence au service de vos <span className="text-paradise-teal">rêves</span>
                    </h3>
                    <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                        Chez Paradise Voyage, nous ne vendons pas seulement des billets ou des chambres d'hôtel. 
                        Nous créons des expériences inoubliables, sécurisées et parfaitement adaptées à vos attentes.
                    </p>

                    <div className="grid grid-cols-1 gap-6">
                        {REASONS.map((reason, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-4 p-4 rounded-xl hover:bg-paradise-light transition-colors duration-300"
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-paradise-teal/10 flex items-center justify-center text-paradise-teal">
                                    <CheckCircle2 size={20} />
                                </div>
                                <span className="font-medium text-slate-700 text-lg">{reason}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    </section>
  );
};

export default WhyUs;