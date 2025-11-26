import { motion } from 'framer-motion'
import { Target, Globe, Brain, Rocket, Heart } from 'lucide-react'

const CareerGoals = () => {
  const challenges = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description: "Integrating AI to automate complex tasks and build smarter, more adaptive systems.",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: Rocket,
      title: "Entrepreneurship",
      description: "Building businesses that create financial stability, which I believe is key to solving many other societal issues.",
      color: "from-violet-500 to-purple-600"
    },
    {
      icon: Heart,
      title: "Mental Health",
      description: "Advocating for well-being and balance as the foundation for sustainable success and innovation.",
      color: "from-pink-500 to-rose-600"
    },
  ]

  return (
    <section className="min-h-screen w-full flex items-center justify-center px-6 sm:px-12 lg:px-24 py-32">
      <div className="w-full max-w-7xl flex flex-col gap-40">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-10"
        >
          <div className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-surface-2/50 border border-border text-sm text-accent">
            <Target size={18} />
            <span>Career Vision</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold">
            Where I'm <span className="gradient-text">Headed</span>
          </h2>
          
          <p className="text-text-secondary text-xl sm:text-2xl max-w-3xl leading-relaxed">
            My goal is to become a Cloud & DevOps professional and eventually a entrepreneur, helping organizations 
            build technology that works better and scales smarter.
          </p>
        </motion.div>

        {/* Career Journey */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <h3 className="text-3xl font-medium text-text">
            My Journey So Far
          </h3>
          
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { year: "2023", role: "Junior IT Analyst", place: "TRU" },
              { year: "2024", role: "Cloud Developer Co-op", place: "BCLC" },
              { year: "2025", role: "IT Analyst", place: "City of Merritt"},
              { year: "2025", role: "Software Developer", place: "Vivacity", current: true },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col items-center text-center gap-6 p-10 rounded-3xl border h-full ${
                  item.current 
                    ? 'bg-accent/5 border-accent/30' 
                    : 'bg-surface/50 border-border'
                }`}
              >
                <div className="text-lg font-mono text-accent">{item.year}</div>
                <div className="font-semibold text-text text-2xl">{item.role}</div>
                <div className="text-lg text-text-muted">{item.place}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <h3 className="text-3xl font-medium text-text">
            Challenges that I would like to contribute to
          </h3>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {challenges.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center gap-10 p-12 rounded-3xl bg-surface/50 border border-border h-full"
                >
                  <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                    <Icon size={48} className="text-white" />
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <h4 className="text-3xl font-semibold text-text">{item.title}</h4>
                    <p className="text-text-secondary text-xl leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* UN SDG */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <div className="flex flex-col items-center text-center gap-16 p-16 sm:p-24 rounded-3xl bg-gradient-to-br from-pink-900/10 to-surface border border-pink-900/20">
            
            <div className="inline-flex items-center justify-center gap-4">
              <Globe size={32} className="text-accent" />
              <span className="text-lg text-accent font-medium">UN Sustainable Development Goal</span>
            </div>
            
            <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-pink-600 to-rose-700 flex items-center justify-center shadow-2xl shadow-pink-500/20">
              <span className="text-8xl">📈</span>
            </div>
            
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-text">
              Decent Work & Economic Growth
            </h3>
            
            <p className="text-text-secondary text-2xl max-w-4xl leading-relaxed">
              I believe technology should create opportunities and help businesses grow sustainably. 
              My work focuses on building efficient systems that enable organizations to do more 
              with less, creating value and supporting economic development.
            </p>

            <div className="inline-block px-10 py-5 rounded-full bg-surface-2/50 text-lg text-text-muted">
              SDG 8 — Promoting inclusive economic growth
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}

export default CareerGoals
