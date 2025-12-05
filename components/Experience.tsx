import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants';
import { FaBriefcase } from 'react-icons/fa';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-0">
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-700"></div>
              
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`md:flex items-center justify-between mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="hidden md:block w-5/12"></div>
                
                {/* Icon */}
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-800 border-4 border-primary flex items-center justify-center z-10 shadow-lg">
                  <FaBriefcase className="text-primary text-sm" />
                </div>

                <div className="w-full md:w-5/12 glass-card p-6 rounded-2xl relative">
                    {/* Arrow for desktop */}
                    <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white/10 backdrop-blur-md border-t border-l border-white/20 transform rotate-45 ${index % 2 === 0 ? '-left-2' : '-right-2'} `}></div>

                    <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
                        {exp.period}
                    </span>
                    <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                    <h4 className="text-md font-semibold text-slate-500 mb-4">{exp.company}</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        {exp.description.map((item, i) => (
                            <li key={i}>{item.replace(/\*\*(.*?)\*\*/g, '$1')}</li>
                        ))}
                    </ul>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;