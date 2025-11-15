import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import React from 'react';
import profileImg from '../assets/profile.jpg';

const About = () => {
  const ref = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [imageError, setImageError] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 
    'TypeScript', 'TailwindCSS', 'Bootstrap', 'jQuery', 
    'Git', 'GitHub', 'Java'
  ]

  return (
    <section id="about" ref={ref} className="relative section-padding bg-white dark:bg-gray-900 overflow-hidden">
      
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-5 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-3xl"></div>
      </motion.div>

      <div ref={sectionRef} className="relative max-w-7xl mx-auto z-10">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
  I'm a passionate Frontend Developer with experience in React.js, JavaScript, and modern UI frameworks. 
  I've delivered responsive websites and reusable component systems during my internship at 1stop.ai, where 
  I designed and developed responsive web pages using HTML, CSS, and JavaScript, and built interactive UI 
  components using jQuery and Bootstrap.
</p>

<p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
  I have a strong foundation in clean UI design, performance optimization, and collaborative Git workflows. 
  Currently pursuing my B.Tech in Computer Science Engineering at Shri Shankaracharya Technical Campus, 
  I'm always eager to learn and build innovative solutions that make a difference.
</p>

<p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
  My projects include building responsive real estate web applications and creating reusable component libraries 
  with Storybook. I'm open to internship opportunities and excited to contribute to meaningful projects.
</p>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="w-64 h-64 rounded-full bg-gradient-to-br from-accent to-purple-600 p-1 shadow-2xl backdrop-blur-sm"
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  
                  <img 
                    src={profileImg}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                  />

                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Core Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-4 py-2 bg-accent/20 dark:bg-accent/30 text-accent rounded-full font-medium border border-accent/30 backdrop-blur-sm"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>

    </section>
  )
}

export default About;
