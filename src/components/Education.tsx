import { motion } from 'motion/react';
import { GraduationCap, Award, Lightbulb, Trophy, HeartHandshake } from 'lucide-react';
import { EDUCATION_LIST, CERTIFICATIONS, WORKSHOPS, ACHIEVEMENTS } from '../data';

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Trophy': return <Trophy className="w-5 h-5 text-yellow-500" />;
    case 'Award': return <Award className="w-5 h-5 text-indigo-500" />;
    case 'HeartHandshake': return <HeartHandshake className="w-5 h-5 text-pink-500" />;
    case 'Lightbulb': return <Lightbulb className="w-5 h-5 text-orange-500" />;
    default: return <Award className="w-5 h-5 text-indigo-500" />;
  }
};

export default function Education() {
  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white"
          >
            Education & Certifications
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              Academic Background
            </h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
              {EDUCATION_LIST.map((edu, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  {/* Icon */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <div className="w-2 h-2 rounded-full bg-indigo-600 group-hover:bg-white transition-colors"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex flex-col gap-1 mb-2">
                      <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{edu.period}</span>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100">{edu.degree}</h4>
                    </div>
                    <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                      {edu.institution}
                    </div>
                    {edu.description && (
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-12">
            {/* Certifications & Workshops */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
                <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                Certifications & Seminars
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="glass-card p-4 rounded-xl border-l-4 border-l-indigo-500">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">{cert.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {WORKSHOPS.map((workshop, idx) => (
                  <div key={idx} className="glass-card p-5 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-200">{workshop.title}</h4>
                      <span className="px-2 py-1 text-[10px] font-semibold tracking-wide uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                        {workshop.type.split(' ')[0]}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {workshop.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-yellow-500" />
                Achievements
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((achievement, idx) => (
                  <div key={idx} className="glass-card p-4 rounded-xl flex items-center gap-4 group hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition-colors">
                    <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform">
                      {getIcon(achievement.icon)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{achievement.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{achievement.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
