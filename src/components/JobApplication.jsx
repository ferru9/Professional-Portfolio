import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Mail, Linkedin, Download, ExternalLink } from 'lucide-react'

const JobApplication = () => {
  const [activeTab, setActiveTab] = useState('resume')

  const tabs = [
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'cover', label: 'Cover Letter', icon: Mail },
    { id: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  ]

  const coverLetter = `Dear Hiring Manager,

I am writing to express my interest in the Cloud/DevOps position at your company.

As a Computing Science graduate from Thompson Rivers University, I have gained hands-on experience in cloud technologies and automation during my co-op placements. At BCLC, I worked on Azure infrastructure projects, helping to automate reporting processes and implement best practices. Currently at Vivacity Technologies, I contribute to software that serves municipalities across British Columbia.

My experience includes:
• Working with cloud platforms and infrastructure
• Building automated processes and workflows  
• Collaborating with teams to deliver reliable solutions
• Supporting systems used by thousands of people

I am excited about the opportunity to bring my skills and enthusiasm to your team. I would welcome the chance to discuss how I can contribute to your organization's success.

Thank you for your consideration.

Best regards,
Fernando Ferrufino`

  const linkedinAbout = `Computing Science graduate from Thompson Rivers University, passionate about cloud technologies and building efficient systems.

Currently working as a Software Developer at Vivacity Technologies, where I help create solutions for municipalities across BC.

Previous experience includes cloud infrastructure work at BCLC and IT support roles that gave me a strong foundation in technology.

Open to opportunities in cloud computing and DevOps. Let's connect!`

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
            <FileText size={18} />
            <span>Application Materials</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold">
            My <span className="gradient-text">Application</span>
          </h2>
          
          <p className="text-text-secondary text-xl sm:text-2xl max-w-3xl leading-relaxed">
            Sample materials prepared for job applications
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="inline-flex p-4 rounded-3xl bg-surface-2/50 border border-border gap-4">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-4 px-10 py-6 rounded-2xl text-xl font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-gradient-1 to-gradient-2 text-white shadow-lg shadow-accent/20'
                      : 'text-text-secondary hover:text-text hover:bg-surface-3'
                  }`}
                >
                  <Icon size={24} />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          {/* Resume */}
          {activeTab === 'resume' && (
            <div className="w-full flex flex-col items-center gap-16">
              <div className="w-full rounded-3xl bg-surface border border-border overflow-hidden">
                <div className="flex items-center justify-center gap-12 p-14 border-b border-border bg-surface-2/50">
                  <FileText size={36} className="text-accent" />
                  <span className="font-medium text-text text-3xl">Resume</span>
                  <a
                    href="/Copy of Experimental Fernando Ferrufino.docx.pdf"
                    download
                    className="btn-primary text-xl py-6 px-12 flex items-center justify-center gap-4 ml-8"
                  >
                    <Download size={24} />
                    <span>Download</span>
                  </a>
                </div>
                
                <div className="w-full h-[1000px] lg:h-[1200px] bg-surface-3">
                  <iframe
                    src="/Copy of Experimental Fernando Ferrufino.docx.pdf"
                    className="w-full h-full"
                    title="Resume"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Cover Letter */}
          {activeTab === 'cover' && (
            <div className="w-full flex flex-col items-center gap-16">
              <div className="w-full rounded-3xl bg-surface border border-border overflow-hidden">
                <div className="flex items-center justify-center gap-12 p-14 border-b border-border bg-surface-2/50">
                  <Mail size={36} className="text-accent" />
                  <span className="font-medium text-text text-3xl">Cover Letter</span>
                  <a
                    href="/Fernando Ferrufino Cover Letter 2.docx (2).pdf"
                    download
                    className="btn-primary text-xl py-6 px-12 flex items-center justify-center gap-4 ml-8"
                  >
                    <Download size={24} />
                    <span>Download</span>
                  </a>
                </div>
                
                <div className="w-full h-[1000px] lg:h-[1200px] bg-surface-3">
                  <iframe
                    src="/Fernando Ferrufino Cover Letter 2.docx (2).pdf"
                    className="w-full h-full"
                    title="Cover Letter"
                  />
                </div>
              </div>
            </div>
          )}

          {/* LinkedIn */}
          {activeTab === 'linkedin' && (
            <div className="w-full flex flex-col items-center gap-32">
              
              {/* Profile Link */}
              <div className="w-full flex flex-col items-center text-center gap-20 p-24 rounded-3xl bg-gradient-to-br from-[#0077b5]/10 to-surface border border-[#0077b5]/30">
                <div className="w-48 h-48 rounded-full bg-[#0077b5] flex items-center justify-center shadow-2xl shadow-[#0077b5]/20">
                  <Linkedin size={96} className="text-white" />
                </div>
                
                <h3 className="text-5xl lg:text-6xl font-display font-bold text-text">
                  Fernando Ferrufino
                </h3>
                
                <p className="text-text-secondary text-3xl">
                  Connect with me on LinkedIn
                </p>
                
                <a
                  href="https://www.linkedin.com/in/fernando-ferrufino/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-6 text-2xl px-16 py-8"
                >
                  <Linkedin size={32} />
                  <span>View Profile</span>
                  <ExternalLink size={24} />
                </a>
              </div>

            </div>
          )}
        </motion.div>
        
      </div>
    </section>
  )
}

export default JobApplication
