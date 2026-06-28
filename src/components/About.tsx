import { motion } from 'motion/react';
import { PERSONAL_INFO, STATS } from '../data';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
              My Journey
            </h3>
            <div className="text-slate-600 dark:text-slate-400 space-y-4 leading-relaxed">
              <p>
                {PERSONAL_INFO.summary}
              </p>
              <p>
                From earning my Bachelor of Computer Applications (BCA) to pursuing my Master of Computer Applications (MCA), my academic journey has laid a strong foundation for my technical expertise. 
              </p>
              <p>
                I thrive on solving complex problems and turning ideas into scalable, SEO-friendly, and beautifully designed web solutions. Whether it's crafting a bespoke WordPress theme, developing a robust Django backend, or building a dynamic React frontend, I bring dedication and craftsmanship to every project.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {STATS.map((stat, index) => (
              <div 
                key={index} 
                className="glass-card p-6 rounded-2xl text-center transform transition-transform hover:-translate-y-1"
              >
                <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
