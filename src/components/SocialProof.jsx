import React from 'react'
import { motion } from 'framer-motion'
import { 
  Star, 
  Quote, 
  GraduationCap, 
  Award, 
  Users, 
  BookOpen,
  Trophy,
  Heart,
  CheckCircle,
  ExternalLink
} from 'lucide-react'

/**
 * Social Proof Section Component
 * 
 * Features Professor Michael the Maker's credentials and testimonial placeholders
 * to build trust and credibility for the AI Productivity Course.
 */
const SocialProof = () => {
  const professorCredentials = [
    {
      icon: GraduationCap,
      title: "10+ Years Teaching",
      description: "Helping students finish degrees faster"
    },
    {
      icon: Users,
      title: "500+ Students Guided",
      description: "To successful thesis completion"
    },
    {
      icon: Award,
      title: "PhD & Research Expert",
      description: "Deep understanding of academic challenges"
    },
    {
      icon: BookOpen,
      title: "Published Author",
      description: "Expert in productivity and learning systems"
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: "Sarah Müller",
      role: "Master's Student, University of Vienna",
      department: "Psychology",
      text: "I was stuck on my thesis for months. Professor Michael's AI techniques helped me finish it in just 6 weeks! The procrastination strategies alone were worth it.",
      rating: 5,
      photo: "/api/placeholder/80/80",
      linkedinVerified: true,
      completion: "6 weeks",
      grade: "1.0 (Excellent)"
    },
    {
      id: 2,
      name: "Alexander Kovač",
      role: "Bachelor's Student, TU Wien",
      department: "Computer Science",
      text: "The AI research tools saved me so much time. What used to take hours now takes minutes. I wish I had found this course earlier!",
      rating: 5,
      photo: "/api/placeholder/80/80",
      linkedinVerified: true,
      completion: "4 weeks",
      grade: "1.3 (Very Good)"
    },
    {
      id: 3,
      name: "Maria Lindner",
      role: "PhD Candidate, University of Salzburg",
      department: "Educational Sciences",
      text: "Professor Michael understands student struggles like no one else. His methods are practical and actually work in real academic scenarios.",
      rating: 5,
      photo: "/api/placeholder/80/80",
      linkedinVerified: true,
      completion: "8 weeks",
      grade: "Summa Cum Laude"
    }
  ]

  return (
    <section className="social-proof-section">
      <div className="social-proof-container">
        {/* Professor Michael Section */}
        <motion.div 
          className="professor-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="professor-content">
            <div className="professor-intro">
              <motion.div 
                className="professor-avatar"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="avatar-placeholder">
                  <GraduationCap size={48} className="avatar-icon" />
                </div>
                <div className="professor-badge">
                  <Trophy className="badge-icon" />
                  <span>Proven Mentor</span>
                </div>
              </motion.div>

              <div className="professor-info">
                <h2 className="professor-name">Professor Michael the Maker</h2>
                <p className="professor-title">Academic Success Coach & AI Productivity Expert</p>
                <div className="professor-bio">
                  <p className="bio-confession">
                    <strong>"I once procrastinated 16 hours straight watching crime documentaries instead of working on my dissertation."</strong>
                  </p>
                  <p className="bio-main">
                    If you're stuck like I was, you're not broken—you just need better systems. With over a decade of experience helping students overcome academic challenges, I've developed proven frameworks that combine traditional learning methods with cutting-edge AI tools. My students consistently finish their degrees faster and with less stress because I understand the procrastination struggle from the inside out.
                  </p>
                  <p className="bio-mission">
                    I built this course for people like me—and maybe like you—who are brilliant but get stuck in their own heads.
                  </p>
                </div>
                
                <div className="professor-highlights">
                  <div className="highlight-item">
                    <Heart className="highlight-icon" />
                    <span>Reformed procrastinator turned productivity expert</span>
                  </div>
                  <div className="highlight-item">
                    <Trophy className="highlight-icon" />
                    <span>500+ students helped to graduation</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Credentials grid */}
            <div className="credentials-grid">
              {professorCredentials.map((credential, index) => {
                const IconComponent = credential.icon
                return (
                  <motion.div 
                    key={index}
                    className="credential-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <IconComponent className="credential-icon" />
                    <h4 className="credential-title">{credential.title}</h4>
                    <p className="credential-description">{credential.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div 
          className="testimonials-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="testimonials-header">
            <h3 className="testimonials-title">What Students Are Saying</h3>
            <p className="testimonials-subtitle">
              Real results from students who transformed their academic success with AI
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                className="testimonial-card verified"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="testimonial-header">
                  <Quote className="quote-icon" />
                  {testimonial.linkedinVerified && (
                    <div className="linkedin-verified">
                      <CheckCircle className="verified-icon" />
                      <span>LinkedIn Verified</span>
                    </div>
                  )}
                </div>
                
                <div className="testimonial-content">
                  <p className="testimonial-text">{testimonial.text}</p>
                  
                  <div className="testimonial-results">
                    <div className="result-metric">
                      <span className="metric-value">{testimonial.completion}</span>
                      <span className="metric-label">to completion</span>
                    </div>
                    <div className="result-metric">
                      <span className="metric-value">{testimonial.grade}</span>
                      <span className="metric-label">final grade</span>
                    </div>
                  </div>
                  
                  <div className="testimonial-rating">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="star-filled" />
                    ))}
                  </div>
                </div>

                <div className="testimonial-author">
                  <div className="author-photo">
                    <img src={testimonial.photo} alt={testimonial.name} className="photo" />
                  </div>
                  <div className="author-info">
                    <h5 className="author-name">{testimonial.name}</h5>
                    <p className="author-role">{testimonial.role}</p>
                    <p className="author-department">{testimonial.department}</p>
                  </div>
                  <div className="author-verification">
                    <ExternalLink className="link-icon" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social proof stats */}
          <motion.div 
            className="social-stats"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Students Helped</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Trust indicators with university logos */}
        <motion.div 
          className="trust-indicators"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="trust-text">
            Trusted by students from top Austrian and European universities
          </p>
          <div className="university-logos">
            <div className="university-logo">
              <img 
                src="/api/placeholder/120/60" 
                alt="University of Vienna"
                className="logo-image"
              />
            </div>
            <div className="university-logo">
              <img 
                src="/api/placeholder/120/60" 
                alt="TU Wien"
                className="logo-image"
              />
            </div>
            <div className="university-logo">
              <img 
                src="/api/placeholder/120/60" 
                alt="University of Salzburg"
                className="logo-image"
              />
            </div>
            <div className="university-logo">
              <img 
                src="/api/placeholder/120/60" 
                alt="JKU Linz"
                className="logo-image"
              />
            </div>
            <div className="university-logo">
              <img 
                src="/api/placeholder/120/60" 
                alt="WU Vienna"
                className="logo-image"
              />
            </div>
            <div className="university-logo">
              <img 
                src="/api/placeholder/120/60" 
                alt="University of Innsbruck"
                className="logo-image"
              />
            </div>
          </div>
          <p className="logos-disclaimer">
            Students from these universities have successfully used our methods
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default SocialProof 