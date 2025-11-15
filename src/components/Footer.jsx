import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://linkedin.com/in/bhavna1312',
      color: 'hover:text-blue-600'
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      url: 'https://github.com/Bhavna1312',
      color: 'hover:text-gray-800 dark:hover:text-gray-200'
    },
    {
      name: 'Email',
      icon: HiMail,
      url: 'mailto:bhavnarajput973@gmail.com',
      color: 'hover:text-red-500'
    }
  ]

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <p className="text-lg font-semibold text-white mb-2">Bhavna Rajput</p>
            <p className="text-sm text-gray-400">
              Full Stack Developer & Creative Builder
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex gap-6"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-2xl text-gray-400 ${social.color} transition-colors`}
                  aria-label={social.name}
                >
                  <Icon />
                </motion.a>
              )
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400"
        >
          <p>© {currentYear} Bhavna Rajput. All rights reserved.</p>
          <p className="mt-2">Built with React, Tailwind CSS, and Framer Motion</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

