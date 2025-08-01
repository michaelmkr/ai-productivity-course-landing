import React from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Zap, 
  Target, 
  Clock, 
  Brain, 
  CheckCircle, 
  BookOpen, 
  Lightbulb,
  TrendingUp,
  Shield,
  Heart,
  Cpu,
  Map,
  Play,
  RefreshCw
} from 'lucide-react'

/**
 * Benefits Section Component
 * 
 * Highlights the key benefits and solutions the AI productivity course offers
 * to students struggling with thesis writing, procrastination, and task management.
 */
const BenefitsSection = () => {
  const makerFramework = [
    {
      icon: Heart,
      title: "M — Mindset Reset",
      description: "Transform your relationship with procrastination and thesis anxiety using proven psychological techniques.",
      color: "text-red-600",
      step: "M"
    },
    {
      icon: Cpu,
      title: "A — AI Templates",
      description: "Access ready-to-use AI prompts and templates for research, writing, and editing your thesis chapters.",
      color: "text-blue-600",
      step: "A"
    },
    {
      icon: Map,
      title: "K — Knowledge Mapping",
      description: "Create visual knowledge maps using AI tools to organize your research and connect complex ideas.",
      color: "text-green-600",
      step: "K"
    },
    {
      icon: Play,
      title: "E — Execution Ritual",
      description: "Build daily execution habits with AI-powered planning and time-blocking for consistent progress.",
      color: "text-purple-600",
      step: "E"
    },
    {
      icon: RefreshCw,
      title: "R — Review Workflow",
      description: "Implement AI-assisted review cycles to refine your work and maintain high academic standards.",
      color: "text-indigo-600",
      step: "R"
    }
  ]

  const additionalBenefits = [
    {
      icon: FileText,
      title: "AI-Powered Thesis Writing",
      description: "Master ChatGPT, Grammarly, and Notion AI to research, outline, and write your thesis faster than ever before.",
      color: "text-orange-600"
    }
  ]

  const painPoints = [
    "Overwhelmed by your thesis workload?",
    "Can't seem to get started on important tasks?",
    "Spending hours on research with little progress?",
    "Feeling lost in the maze of academic writing?",
    "Struggling to stay motivated and focused?"
  ]

  return (
    <section className="benefits-section">
      <div className="benefits-container">
        {/* Section header */}
        <motion.div 
          className="benefits-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="benefits-title">
            Transform Your Academic Life with AI
          </h2>
          <p className="benefits-subtitle">
            Stop struggling with outdated study methods. Learn how cutting-edge AI tools 
            can solve your biggest academic challenges and help you succeed faster.
          </p>
        </motion.div>

        {/* Student story snippet */}
        <motion.div 
          className="student-story-box"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="story-header">
            <div className="story-photo">
              <img src="/api/placeholder/60/60" alt="Anna from TU Wien" className="student-photo" />
              <div className="story-badge">
                <CheckCircle className="verified-icon" />
                <span>Verified Student</span>
              </div>
            </div>
            <div className="story-intro">
              <h3 className="story-name">Anna from TU Wien</h3>
              <p className="story-role">Master's in Computer Science</p>
            </div>
          </div>
          
          <div className="story-content">
            <blockquote className="story-quote">
              "I was paralyzed by procrastination for months. My thesis seemed impossible, and I was drowning in overwhelm. Then I discovered Professor Michael's AI strategies. Six weeks later, I submitted my thesis with confidence. The transformation was incredible."
            </blockquote>
            
            <div className="story-results">
              <div className="result-item">
                <span className="result-number">6</span>
                <span className="result-label">Weeks to Completion</span>
              </div>
              <div className="result-item">
                <span className="result-number">95%</span>
                <span className="result-label">Final Grade</span>
              </div>
              <div className="result-item">
                <span className="result-number">0</span>
                <span className="result-label">All-nighters</span>
              </div>
            </div>
          </div>
          
          <p className="story-cta">
            <strong>Join Anna and 500+ other students who beat procrastination with AI.</strong>
          </p>
        </motion.div>

        {/* M.A.K.E.R Framework Section */}
        <motion.div 
          className="framework-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="framework-header">
            <h3 className="framework-title">The M.A.K.E.R Framework</h3>
            <p className="framework-subtitle">
              Our proprietary 5-step system that transforms procrastinators into productive thesis writers
            </p>
          </div>
          
          <div className="framework-grid">
            {makerFramework.map((step, index) => {
              const IconComponent = step.icon
              return (
                <motion.div 
                  key={index}
                  className="framework-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="framework-step-indicator">
                    <span className="step-letter">{step.step}</span>
                  </div>
                  <div className="framework-icon-wrapper">
                    <IconComponent className={`framework-icon ${step.color}`} />
                  </div>
                  <h4 className="framework-title">{step.title}</h4>
                  <p className="framework-description">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Additional Benefits */}
        <div className="benefits-grid">
          {additionalBenefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <motion.div 
                key={index}
                className="benefit-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="benefit-icon-wrapper">
                  <IconComponent className={`benefit-icon ${benefit.color}`} />
                </div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="benefits-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="benefits-cta-content">
            <Lightbulb className="cta-icon-large" />
            <h3>Ready to Study Smarter?</h3>
            <p>Join hundreds of students who've already transformed their academic success with AI.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BenefitsSection 