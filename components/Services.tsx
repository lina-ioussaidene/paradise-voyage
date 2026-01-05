import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-paradise-light relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-paradise-teal font-semibold tracking-wider uppercase mb-3">Nos Expertises</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-paradise-dark mb-6">Des services conçus pour vous</h3>
          <div className="w-20 h-1 bg-paradise-sand mx-auto rounded-full"></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {SERVICES.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-paradise-teal/10 transition-all duration-300 border border-transparent hover:border-paradise-sand/30 group"
            >
              <div className="w-16 h-16 bg-paradise-light rounded-2xl flex items-center justify-center mb-6 group-hover:bg-paradise-teal transition-colors duration-300">
                <service.icon 
                  size={32} 
                  className="text-paradise-teal group-hover:text-white transition-colors duration-300" 
                  strokeWidth={1.5}
                />
              </div>
              <h4 className="text-xl font-bold text-paradise-dark mb-3 group-hover:text-paradise-teal transition-colors">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;