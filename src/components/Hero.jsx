import { motion } from 'framer-motion'
import { Linkedin, Mail, ChevronDown } from 'lucide-react'

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.5 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 lg:px-24 py-32">
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full max-w-7xl mx-auto text-center"
      >
        {/* Name with Animation */}
        <motion.div variants={item} className="mb-12">
          <motion.h1 
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-none tracking-tight"
          >
            <motion.span 
              className="block text-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Fernando
            </motion.span>
            <motion.span 
              className="block gradient-text glow-text"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Ferrufino
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Animated Line */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
        >
          <div className="w-32 h-[2px] bg-gradient-to-r from-gradient-1 via-gradient-2 to-gradient-3 rounded-full" />
        </motion.div>

        {/* Location & Education */}
        <motion.div variants={item} className="mb-16 space-y-2">
          <p className="text-lg text-text-muted ">Kamloops, BC, Canada</p>

        </motion.div>

        {/* Contact Buttons */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.a
            href="https://www.linkedin.com/in/fernando-ferrufino/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary flex items-center gap-3 text-lg px-8 py-4"
          >
            <Linkedin size={24} />
            LinkedIn
          </motion.a>
          <motion.a
            href="mailto:contact@fernandoferrufino.com"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary flex items-center gap-3 text-lg px-8 py-4"
          >
            <Mail size={24} />
            Contact
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-12"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-text-muted"
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
