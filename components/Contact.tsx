import React from 'react';
import { motion } from 'framer-motion';
import { SOCIAL_LINKS, CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 relative">
       <div className="container mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
        >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
                Have a project in mind or just want to say hi?
            </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                    I'm currently available for freelance work and full-time opportunities. 
                    If you have a project that needs a skilled developer, let's talk.
                </p>
                
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl">
                            {(() => {
                                const link = SOCIAL_LINKS.find(l => l.platform === 'Email');
                                return link ? <link.icon /> : null;
                            })()}
                        </div>
                        <div>
                            <p className="text-sm text-slate-500">Email</p>
                            <a href={`mailto:${CONTACT_INFO.email}`} className="font-semibold hover:text-primary transition-colors">{CONTACT_INFO.email}</a>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl">
                             {/* Phone icon isn't in social links list directly, just reusing style */}
                             <span className="font-bold">P</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500">Phone</p>
                            <a href={`tel:${CONTACT_INFO.phone}`} className="font-semibold hover:text-primary transition-colors">{CONTACT_INFO.phone}</a>
                        </div>
                    </div>
                </div>

                <div className="mt-12">
                    <h4 className="font-semibold mb-4">Follow Me</h4>
                    <div className="flex gap-4">
                        {SOCIAL_LINKS.map((link) => (
                            <a
                                key={link.platform}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                            >
                                <link.icon />
                            </a>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Form */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-8 rounded-2xl"
            >
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <input type="text" id="name" className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <input type="email" id="email" className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="john@example.com" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                        <input type="text" id="subject" className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="Project Discussion" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                        <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button type="button" className="w-full py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all transform hover:-translate-y-1">
                        Send Message
                    </button>
                </form>
            </motion.div>
        </div>
       </div>
    </section>
  );
};

export default Contact;