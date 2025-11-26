import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import CareerGoals from './components/CareerGoals'
import LabourMarket from './components/LabourMarket'
import JobApplication from './components/JobApplication'
import IntroGame from './components/IntroGame'
import { Target, TrendingUp, FileText } from 'lucide-react'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')
  const [showNav, setShowNav] = useState(false)

  const sections = [
    { id: 'hero', label: 'Home', icon: null },
    { id: 'career', label: 'Career Goals', icon: Target },
    { id: 'labour', label: 'Industry', icon: TrendingUp },
    { id: 'application', label: 'Application', icon: FileText },
  ]

  useEffect(() => {
    if (!showIntro) {
      // Reset scroll when entering the main site
      window.scrollTo(0, 0)
    }
  }, [showIntro])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight

      // Show nav after scrolling past hero
      setShowNav(scrollPosition > windowHeight * 0.5)

      // Determine active section
      const sectionElements = sections.map(s => ({
        id: s.id,
        element: document.getElementById(s.id)
      }))

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const { id, element } = sectionElements[i]
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= windowHeight * 0.4) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-bg noise grid-pattern">
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroGame key="intro" onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {/* Ambient Background - Always present but animated in */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-1/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-gradient-2/10 rounded-full blur-[120px] animate-float delay-2" />
      </motion.div>

      {/* Main Content - Only fully visible/interactive after intro */}
      {!showIntro && (
        <div>
          {/* Header */}
          <motion.header 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="fixed top-0 left-0 right-0 z-50 py-8"
          >
            <div className="text-center">
              <span className="text-sm font-medium text-text-muted tracking-[0.3em] uppercase">
                Professional Portfolio
              </span>
            </div>
          </motion.header>

          {/* Sticky Section Navigator */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ 
              opacity: showNav ? 1 : 0, 
              x: showNav ? 0 : 50,
              pointerEvents: showNav ? 'auto' : 'none'
            }}
            transition={{ duration: 0.3 }}
            className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
          >
            {/* Background Progress line - far behind */}
            <div className="absolute right-6 top-0 bottom-0 w-[2px] bg-border/30 -z-20" />
            
            {/* Active Progress line - behind icons */}
            <motion.div 
              className="absolute right-6 top-0 w-[2px] bg-accent/50 rounded-full -z-10"
              animate={{
                height: activeSection === 'career' ? '20%' 
                  : activeSection === 'labour' ? '55%' 
                  : activeSection === 'application' ? '100%' 
                  : '0%'
              }}
              transition={{ duration: 0.3 }}
            />

            {/* Navigation Buttons */}
            <div className="flex flex-col items-end gap-6 relative z-10">
              {sections.slice(1).map((section) => {
                const Icon = section.icon
                const isActive = activeSection === section.id
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollTo(section.id)}
                    className={`group flex items-center gap-4 transition-all duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                    }`}
                  >
                    <span className={`text-sm font-medium transition-all duration-300 ${
                      isActive 
                        ? 'opacity-100 translate-x-0 text-accent' 
                        : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-text-secondary'
                    }`}>
                      {section.label}
                    </span>
                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-accent text-bg scale-110' 
                        : 'bg-surface border border-border text-text-secondary group-hover:border-accent/50'
                    }`}>
                      {Icon && <Icon size={20} />}
                    </div>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Mobile Section Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ 
              opacity: showNav ? 1 : 0, 
              y: showNav ? 0 : 50,
              pointerEvents: showNav ? 'auto' : 'none'
            }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 lg:hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-surface/90 backdrop-blur-xl border border-border">
              {sections.slice(1).map((section) => {
                const Icon = section.icon
                const isActive = activeSection === section.id
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollTo(section.id)}
                    className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                      isActive 
                        ? 'bg-accent text-bg' 
                        : 'bg-surface-2 text-text-secondary'
                    }`}
                  >
                    {Icon && <Icon size={18} />}
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Main Content */}
          <main className="relative z-10">
            <div id="hero">
              {/* Force re-mount of Hero when intro finishes to replay animations */}
              <Hero key="hero-section" />
            </div>
            <div id="career">
              <CareerGoals />
            </div>
            <div id="labour">
              <LabourMarket />
            </div>
            <div id="application">
              <JobApplication />
            </div>
          </main>

          {/* Footer */}
          <footer className="relative z-10 py-20">
            <div className="text-center">
              <p className="text-text-muted text-sm">
                © {new Date().getFullYear()} Fernando Ferrufino
              </p>
            </div>
          </footer>
        </div>
      )}
    </div>
  )
}

export default App
