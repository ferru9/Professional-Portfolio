import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useMemo } from 'react'
import { Terminal, Play, Bug, ShieldCheck, AlertTriangle, Power } from 'lucide-react'

const IntroGame = ({ onComplete }) => {
  const [stage, setStage] = useState('init') // init, boot, game, success, exiting
  const [bootLines, setBootLines] = useState([])
  const [bugsCaught, setBugsCaught] = useState(0)
  
  const commands = useMemo(() => [
    "INITIALIZING_CORE_SYSTEMS...",
    "LOADING_ASSETS...",
    "CONNECTING_TO_CLOUD_NODES...",
    "ESTABLISHING_SECURE_LINK...",
    "ERROR: BUGS DETECTED IN SYSTEM.",
    "INITIATING_DEBUG_PROTOCOL..."
  ], [])

  const TOTAL_BUGS = 3

  // Boot sequence logic
  useEffect(() => {
    if (stage === 'boot') {
      let currentIndex = 0
      const interval = setInterval(() => {
        if (currentIndex < commands.length) {
          setBootLines(prev => [...prev, commands[currentIndex]])
          currentIndex++
        } else {
          clearInterval(interval)
          setTimeout(() => setStage('game'), 800)
        }
      }, 300) 
      return () => clearInterval(interval)
    }
  }, [stage, commands])

  // Game logic
  useEffect(() => {
    if (bugsCaught >= TOTAL_BUGS) {
      setTimeout(() => setStage('success'), 500)
    }
  }, [bugsCaught])

  // Auto-advance from success
  useEffect(() => {
    if (stage === 'success') {
      const timer = setTimeout(() => {
        handleComplete()
      }, 1500) 
      return () => clearTimeout(timer)
    }
  }, [stage])

  const handleBugClick = () => {
    setBugsCaught(prev => prev + 1)
  }

  const handleComplete = () => {
    setStage('exiting')
    // Wait for the exit animation to finish before unmounting
    setTimeout(onComplete, 300) 
  }

  return (
    <motion.div 
      className="fixed inset-0 z-[9999] flex items-center justify-center font-mono overflow-hidden bg-black"
      animate={{ 
        opacity: stage === 'exiting' ? 0 : 1,
        pointerEvents: stage === 'exiting' ? "none" : "auto"
      }}
      transition={{ duration: 0.3 }} 
    >
      {/* Content Container */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="w-full h-full bg-[linear-gradient(transparent_50%,rgba(0,212,255,0.1)_50%)] bg-[length:100%_4px]" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
        </div>

        <AnimatePresence mode='wait'>
          
          {/* 1. Init Stage - Start Button */}
          {stage === 'init' && (
            <motion.div 
              key="init"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5, transition: { duration: 0.2 } }}
              className="flex flex-col items-center gap-8 z-20"
            >
              <motion.button
                onClick={() => setStage('boot')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative w-32 h-32 rounded-full border-4 border-accent flex items-center justify-center bg-accent/10 hover:bg-accent/20 transition-all duration-300 cursor-pointer"
              >
                <Power size={48} className="text-accent" />
                <div className="absolute inset-0 rounded-full border-t-4 border-transparent group-hover:border-t-accent animate-spin transition-all" />
                <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl group-hover:bg-accent/40 transition-all" />
              </motion.button>
              <div className="text-center space-y-2">
                <h1 className="text-2xl text-white font-bold tracking-widest">SYSTEM STANDBY</h1>
                <p className="text-accent/70 text-sm tracking-[0.3em] animate-pulse">CLICK TO INITIALIZE</p>
              </div>
            </motion.div>
          )}

          {/* 2. Boot Sequence */}
          {stage === 'boot' && (
            <motion.div 
              key="boot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
              className="w-full max-w-lg px-8 z-10"
            >
              <div className="flex items-center gap-3 mb-6 text-accent">
                <Terminal size={24} />
                <span className="text-sm tracking-widest">SYSTEM_BOOT_SEQUENCE</span>
              </div>
              <div className="space-y-2 font-mono text-sm sm:text-base">
                {bootLines.map((line, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`${line && line.includes("ERROR") ? "text-rose-500 font-bold" : "text-text-secondary"}`}
                  >
                    <span className="text-accent mr-2">{'>'}</span>
                    {line}
                  </motion.div>
                ))}
                <motion.div 
                  animate={{ opacity: [0, 1] }} 
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-3 h-5 bg-accent mt-2"
                />
              </div>
            </motion.div>
          )}

          {/* 3. Game Stage */}
          {stage === 'game' && (
            <motion.div 
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1, transition: { duration: 0.2 } }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center z-20"
            >
              <div className="absolute top-[15%] left-0 right-0 text-center space-y-4 pointer-events-none z-10 px-4">
                <div className="flex items-center justify-center gap-3 text-rose-500 animate-pulse">
                  <AlertTriangle size={40} />
                  <span className="text-3xl font-bold tracking-widest">SYSTEM ALERT</span>
                </div>
                <p className="text-text-secondary text-xl">TAP THE BUGS TO FIX SYSTEM: <span className="text-white font-bold">{bugsCaught} / {TOTAL_BUGS}</span></p>
              </div>

              <div className="absolute inset-0 w-full h-full">
                {Array.from({ length: TOTAL_BUGS }).map((_, i) => (
                   <BugTarget 
                      key={i} 
                      index={i} 
                      onCatch={handleBugClick} 
                    />
                ))}
              </div>
            </motion.div>
          )}

          {/* 4. Success Stage */}
          {stage === 'success' && (
            <motion.div 
              key="success"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0, transition: { duration: 0.2 } }}
              className="flex flex-col items-center gap-8 z-30 relative"
            >
              <div className="text-center space-y-6">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.8, ease: "easeOut" }} 
                  className="flex justify-center text-emerald-500"
                >
                  <ShieldCheck size={100} />
                </motion.div>
                
                <div className="space-y-2">
                  <motion.h1 
                    className="text-5xl sm:text-7xl font-bold text-white tracking-tighter"
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                  >
                    SYSTEM
                    <span className="text-emerald-500">.SECURE</span>
                  </motion.h1>
                  <p className="text-emerald-400/80 tracking-[0.3em] text-sm sm:text-base uppercase animate-pulse">
                    ACCESS GRANTED - ENTERING PORTFOLIO...
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Screen glitch/flash effect on exit */}
      {stage === 'exiting' && (
        <motion.div 
          className="absolute inset-0 bg-white z-[100] mix-blend-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 1, 0] }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  )
}

const BugTarget = ({ index, onCatch }) => {
  const [caught, setCaught] = useState(false)
  const positions = [
    { left: '20%', top: '40%' },
    { left: '75%', top: '30%' },
    { left: '50%', top: '65%' }
  ]
  const pos = positions[index] || positions[0]

  const handleClick = (e) => {
    e.stopPropagation()
    e.preventDefault()
    if (!caught) {
      setCaught(true)
      onCatch()
    }
  }

  if (caught) return null

  return (
    <motion.button
      onClick={handleClick}
      className="absolute flex items-center justify-center cursor-pointer z-50"
      style={{
        left: pos.left,
        top: pos.top,
        width: '120px',
        height: '120px',
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        x: [0, 30, -30, 0],
        y: [0, -30, 30, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.2
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
        <div className="absolute inset-0 bg-rose-500/30 rounded-full blur-xl animate-pulse" />
        <Bug size={80} className="text-rose-500 relative z-10" />
      </div>
    </motion.button>
  )
}

export default IntroGame
