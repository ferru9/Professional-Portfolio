import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Users, MessageSquare, AlertTriangle, CheckCircle } from 'lucide-react'

const LabourMarket = () => {
  const stats = [
    { value: "≈1.45M", label: "Canadians working in tech roles (2024)", trend: "up" },
    { value: "1.9%", label: "Tech employment growth (2024)", trend: "up" },
    { value: "3.3%", label: "Tech-sector unemployment (2025)", trend: "stable" },
    { value: "≈803K", label: "Workers in Canada’s ICT sector (2024)", trend: "stable" },
  ]
  
  

  const positives = [
    "Strong demand for experienced professionals with specialized skills",
    "Remote work opportunities have expanded access to global job markets",
    "Cloud computing and cybersecurity sectors continue to grow",
    "Companies investing in employee training and upskilling programs",
  ]

  const challenges = [
    "Entry-level and youth job prospects are under pressure in many sectors amid slowing hiring and structural changes",  
    "Unemployment among youth and new graduates has risen in recent years, undermining the traditional ‘degree premium’",  
    "Tech-sector layoffs and job losses have occurred in Canada and globally during 2023–2024, increasing competition for available roles",  
    "More applicants are competing for fewer junior and mid-level positions, especially in fields vulnerable to automation or economic downturn",  
    "Some employers appear to favour experienced hires over new graduates, especially where immediate productivity is required",  
  ];
  

  const decliningAreas = [
    { area: "Junior Developer Roles", change: "Predicted decline", reason: "Hiring slowdowns and AI-assisted coding reducing entry-level demand" },
    { area: "Traditional IT Support", change: "Downward trend", reason: "Shift to cloud, automation, and self-service IT" },
    { area: "Manual Software Testing", change: "Declining", reason: "Rapid adoption of AI-driven automated testing tools" },
  ]
  

  const growingAreas = [
    { area: "AI & Machine Learning", change: "Strong growth", reason: "Widespread adoption of AI across industries" },
    { area: "Cloud Security", change: "Rapid growth", reason: "Increasing threats and mandatory compliance requirements" },
    { area: "DevOps / Platform Engineering", change: "Steady growth", reason: "Rising need for automation and scalable infrastructure" },
  ]
  

  const quotes = [
    {
      text: "The tech industry is moving towards specialists rather than generalists, so having a deep understanding of a specific technology is more valuable than having a broad understanding of many technologies.",
      source: "Dave Cassidy, BCLC Azure Cloud Product Owner"
    },
    {
      text: "Be honest, ethical, and respectful in all interactions. Treat others with empathy and fairness.",
      source: "George Emery, Vivacity Technologies CEO"
    },
  ]

  return (
    <section className="min-h-screen w-full flex items-center justify-center px-6 sm:px-12 lg:px-24 py-32 bg-surface/30">
      <div className="w-full max-w-7xl flex flex-col gap-40">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-10"
        >
          <div className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-surface-2/50 border border-border text-sm text-accent">
            <TrendingUp size={18} />
            <span>Labour Market Research</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold">
            The Tech <span className="gradient-text">Industry</span>
          </h2>
          
          <p className="text-text-secondary text-xl sm:text-2xl max-w-3xl leading-relaxed">
            A balanced look at the current technology job market, the opportunities, 
            challenges, and evolving landscape that new graduates face today.
          </p>
        </motion.div>

        {/* Key Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <h3 className="text-3xl font-medium text-text">
            Key Statistics
          </h3>
          
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-6 p-10 rounded-3xl bg-surface/50 border border-border"
              >
                <div className={`text-4xl sm:text-5xl lg:text-6xl font-display font-bold ${
                  stat.trend === 'down' ? 'text-rose-400' : 'gradient-text'
                }`}>
                  {stat.value}
                </div>
                <div className="text-lg text-text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Positive Trends */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <div className="flex items-center justify-center gap-6">
            <CheckCircle size={36} className="text-emerald-400" />
            <h3 className="text-3xl font-medium text-text">Positive Trends</h3>
          </div>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            {positives.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-8 p-10 rounded-3xl bg-emerald-500/5 border border-emerald-500/20"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-400 flex-shrink-0" />
                <span className="text-text-secondary text-xl leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <div className="flex items-center justify-center gap-6">
            <AlertTriangle size={36} className="text-amber-400" />
            <h3 className="text-3xl font-medium text-text">Current Challenges</h3>
          </div>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            {challenges.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-8 p-10 rounded-3xl bg-amber-500/5 border border-amber-500/20"
              >
                <span className="w-4 h-4 rounded-full bg-amber-400 flex-shrink-0" />
                <span className="text-text-secondary text-xl leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Growing vs Declining */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <h3 className="text-3xl font-medium text-text">
            Sector Analysis
          </h3>
          
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Growing */}
            <div className="flex flex-col gap-10 p-12 rounded-3xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center justify-center gap-4">
                <TrendingUp size={32} className="text-emerald-400" />
                <h4 className="text-2xl font-semibold text-emerald-400">Growing Sectors</h4>
              </div>
              
              <div className="flex flex-col gap-8">
                {growingAreas.map((item, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-surface/50">
                    <div className="font-semibold text-text text-xl">{item.area}</div>
                    <div className="text-emerald-400 font-mono text-lg">{item.change}</div>
                    <div className="text-text-muted text-base">{item.reason}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Declining */}
            <div className="flex flex-col gap-10 p-12 rounded-3xl bg-rose-500/5 border border-rose-500/20">
              <div className="flex items-center justify-center gap-4">
                <TrendingDown size={32} className="text-rose-400" />
                <h4 className="text-2xl font-semibold text-rose-400">Declining Sectors</h4>
              </div>
              
              <div className="flex flex-col gap-8">
                {decliningAreas.map((item, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-surface/50">
                    <div className="font-semibold text-text text-xl">{item.area}</div>
                    <div className="text-rose-400 font-mono text-lg">{item.change}</div>
                    <div className="text-text-muted text-base">{item.reason}</div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </motion.div>

        {/* What This Means */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <div className="w-full flex flex-col items-center text-center gap-10 p-16 rounded-3xl bg-surface/50 border border-border">
            <h3 className="text-3xl font-medium text-text">
              What This Means for New Graduates
            </h3>
            
            <p className="text-text-secondary text-xl max-w-4xl leading-relaxed">
              The tech industry is evolving rapidly. While traditional entry-level roles are declining, 
              opportunities exist for those who adapt. Success requires continuous learning, 
              building real projects, and developing skills in growing areas like cloud computing, 
              automation, and AI integration, which is exactly why I've focused my career path 
              on DevOps and cloud technologies.
            </p>
          </div>
        </motion.div>

        {/* Networking Insights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-20"
        >
          <div className="flex items-center justify-center gap-5">
            <MessageSquare size={36} className="text-accent" />
            <h3 className="text-3xl font-medium text-text">What I've Learned from Networking</h3>
          </div>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-16">
            {quotes.map((quote, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center gap-10 p-16 rounded-3xl bg-surface/50 border border-border"
              >
                <div className="text-8xl text-accent/30">"</div>
                
                <p className="text-text-secondary text-2xl italic leading-relaxed">
                  {quote.text}
                </p>
                
                <p className="text-lg text-text-muted">— {quote.source}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <div className="w-full p-8 rounded-2xl bg-surface/30 border border-border text-center">
            <p className="text-text-muted text-sm">
              Sources: Reuters, TechRadar, AP News, Government of Canada Job Bank, BC Tech Association
            </p>
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}

export default LabourMarket
