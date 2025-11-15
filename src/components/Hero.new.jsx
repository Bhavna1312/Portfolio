import React, { useState, useEffect } from "react";
import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';

const useTypingEffect = (text, speed = 120, pause = 1200) => {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timeout;

    if (index < text.length) {
      timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);
    } else {
      timeout = setTimeout(() => {
        setDisplayText("");
        setIndex(0);
      }, pause);
    }

    return () => clearTimeout(timeout);
  }, [index, text, speed, pause]);

  return displayText;
};

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.5 },
    },
  };

  const typedName = useTypingEffect("Bhavna Rajput", 120, 1500);

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center bg-dark-bg overflow-hidden px-4">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{
          background: [
            'linear-gradient(135deg, #0B1120 0%, #1E3A8A 50%, #06B6D4 100%)',
            'linear-gradient(135deg, #06B6D4 0%, #0B1120 50%, #1E3A8A 100%)',
            'linear-gradient(135deg, #1E3A8A 0%, #06B6D4 50%, #0B1120 100%)',
          ],
        }}
        transition={{
          duration: 15,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
      />

      {/* Floating Blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-royal-blue rounded-full filter blur-2xl opacity-20"
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan rounded-full filter blur-3xl opacity-20"
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
      />

      <motion.div
        className="relative z-10 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
  variants={itemVariants}
  className="text-4xl font-bold text-black"
>
  {typedName}
  <span className="animate-pulse">|</span>
</motion.h1>

        <motion.p className="text-lg md:text-xl text-text-slate max-w-2xl mx-auto mb-8" variants={itemVariants}>
          I craft immersive digital experiences with modern web technologies.
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row justify-center items-center gap-6" variants={itemVariants}>
          {/* Primary Button */}
          <a
            href="#projects"
            className="relative inline-block px-8 py-3 font-semibold text-white bg-gradient-to-r from-sky-blue to-cyan rounded-full shadow-lg shadow-cyan/20 transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl hover:shadow-cyan/40"
          >
            View My Work
          </a>

          {/* Secondary Button */}
          <a
            href="#contact"
            className="relative inline-block p-0.5 rounded-full font-semibold text-text-slate transition-all duration-300 ease-in-out transform hover:scale-105 group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-sky-blue to-cyan rounded-full"></span>
            <span className="relative block px-8 py-2.5 bg-dark-bg rounded-full group-hover:bg-opacity-90">
              Contact Me
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FiArrowDown className="text-text-slate text-3xl opacity-50" />
      </motion.div>
    </section>
  );
};

export default Hero;
