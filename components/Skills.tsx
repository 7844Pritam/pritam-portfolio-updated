import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  // Group skills by category
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            A comprehensive toolset for modern development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, catIndex) => (
                <motion.div 
                    key={category}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 }}
                    className="glass-card p-6 rounded-2xl"
                >
                    <h3 className="text-xl font-bold mb-4 text-primary">{category}</h3>
                    <div className="flex flex-wrap gap-4">
                        {SKILLS.filter(s => s.category === category).map((skill) => (
                             <motion.div
                                key={skill.name}
                                variants={itemVariants}
                                whileHover={{ scale: 1.1 }}
                                className="flex flex-col items-center gap-2 group cursor-pointer"
                             >
                                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm group-hover:shadow-md group-hover:shadow-primary/20 transition-all border border-slate-200 dark:border-slate-700">
                                    <skill.icon className="text-3xl text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors" />
                                </div>
                                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{skill.name}</span>
                             </motion.div>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;