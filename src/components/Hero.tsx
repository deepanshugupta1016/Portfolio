import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetweenTitles = 2000;

  useEffect(() => {
    const handleType = () => {
      const currentTitle = PERSONAL_INFO.heroTitles[titleIndex];
      
      if (isDeleting) {
        setText(currentTitle.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.heroTitles.length);
        }
      } else {
        setText(currentTitle.substring(0, text.length + 1));
        if (text === currentTitle) {
          if (PERSONAL_INFO.heroTitles.length > 1) {
            setTimeout(() => setIsDeleting(true), delayBetweenTitles);
          }
          return;
        }
      }
    };

    const timer = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, titleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob dark:bg-purple-900/20 dark:mix-blend-normal"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 dark:bg-indigo-900/20 dark:mix-blend-normal"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 dark:bg-pink-900/20 dark:mix-blend-normal"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            className="flex-1 space-y-6 md:pr-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold tracking-wide text-indigo-600 dark:text-indigo-400 uppercase">
              Hello, I'm
            </h2>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-slate-900 dark:text-white">
              {PERSONAL_INFO.name}
            </h1>
            
            <div className="h-16 md:h-12 flex items-center justify-center md:justify-start">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-medium text-slate-600 dark:text-slate-300">
                A <span className="text-indigo-600 dark:text-indigo-400 font-semibold border-r-2 border-indigo-600 dark:border-indigo-400 pr-1 animate-pulse">{text}</span>
              </h3>
            </div>
            
            <p className="max-w-2xl text-base md:text-lg text-slate-600 dark:text-slate-400 mx-auto md:mx-0">
              I design and develop premium, responsive, and high-performance websites. Specialized in modern frameworks and robust backend solutions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
              <a 
                href={PERSONAL_INFO.resumeUrl} 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                Download Resume
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 pt-6">
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <Linkedin className="w-6 h-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <Github className="w-6 h-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <Mail className="w-6 h-6" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full max-w-md mx-auto relative hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-square rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl z-10 bg-gradient-to-tr from-indigo-100 to-purple-50 dark:from-indigo-900/40 dark:to-purple-900/40 flex items-center justify-center">
              {PERSONAL_INFO.profileImage ? (
                <img 
                  src={PERSONAL_INFO.profileImage} 
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-slate-300 dark:text-slate-600 flex flex-col items-center">
                    <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                </div>
              )}
            </div>
            
            {/* Decorative elements behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full border border-indigo-200 dark:border-indigo-900/50 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full border border-dashed border-purple-200 dark:border-purple-900/50 animate-[spin_15s_linear_infinite_reverse]"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
