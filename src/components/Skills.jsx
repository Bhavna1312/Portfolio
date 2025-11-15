import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiVite
} from 'react-icons/si'

const Skills = () => {
  const ref = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML', icon: SiHtml5, color: 'text-orange-500' },
        { name: 'CSS', icon: SiCss3, color: 'text-blue-500' },
        { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-500' },
        { name: 'React', icon: SiReact, color: 'text-cyan-500' },
        { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
        { name: 'TailwindCSS', icon: SiTailwindcss, color: 'text-cyan-400' },
        { name: 'Bootstrap', icon: SiBootstrap, color: 'text-purple-600' },
        { name: 'jQuery', icon: SiJavascript, color: 'text-blue-400' },
        { name: 'Vite', icon: SiVite, color: 'text-purple-500' }
      ]
    },
    {
      category: 'Backend & Tools',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-600' },
        { name: 'Java', icon: SiJavascript, color: 'text-red-600' },
        { name: 'Git', icon: SiGit, color: 'text-orange-600' },
        { name: 'GitHub', icon: SiGithub, color: 'text-gray-800 dark:text-gray-200' }
      ]
    }
  ]

  return (
    <section id="skills" ref={ref} className="relative section-padding bg-white dark:bg-gray-900 overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-5 pointer-events-none"
      >
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-400 to-pink-600 rounded-full blur-3xl"></div>
      </motion.div>

      <div ref={sectionRef} className="relative max-w-7xl mx-auto z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
        >
          Skills & Technologies
        </motion.h2>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-200 text-center">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {category.skills.map((skill, index) => {
                  const Icon = skill.icon
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: categoryIndex * 0.2 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="flex flex-col items-center p-6 bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-xl hover:shadow-lg transition-all border border-white/20 dark:border-gray-700/20 hover:bg-white/20 dark:hover:bg-gray-800/20"
                    >
                      <Icon size={48} className={skill.color} />
                      <span className="mt-4 text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                        {skill.name}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

