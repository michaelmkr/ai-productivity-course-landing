import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mail, 
  User, 
  Phone, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  Gift,
  Users,
  Lock,
  Clock,
  Zap
} from 'lucide-react'
import { signupSchema, submitFormData } from '../utils/formValidation'

/**
 * GDPR-Compliant Signup Form Component
 * 
 * Collects user information with proper consent mechanisms and validation
 * for the AI Productivity Course landing page.
 */
const SignupForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null
  const [spotsLeft, setSpotsLeft] = useState(12)
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  })

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, dirtyFields },
    watch,
    reset
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      gdprConsentAndUpdates: true,
      wantTips: false
    }
  })

  // Watch form values for real-time updates
  const watchedValues = watch()

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Simulate spots decreasing
  useEffect(() => {
    const spotTimer = setInterval(() => {
      setSpotsLeft(prev => Math.max(8, prev - Math.random() > 0.95 ? 1 : 0))
    }, 30000) // Check every 30 seconds

    return () => clearInterval(spotTimer)
  }, [])

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const result = await submitFormData(data)
      
      if (result.success) {
        setSubmitStatus('success')
        reset() // Clear form after successful submission
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="signup-section" id="signup">
      <div className="signup-container">
        {/* Section header */}
        <motion.div 
          className="signup-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="signup-badge">
            <Gift className="badge-icon" />
            <span>Limited Time Offer</span>
          </div>
          
          <h2 className="signup-title">
            Reserve Your Spot Now
          </h2>
          
          <p className="signup-subtitle">
            Be among the first 20 students to get exclusive <strong>FREE</strong> access 
            to the complete AI Productivity Course (valued at €297).
          </p>

          <div className="signup-incentives">
            <div className="incentive-item urgency">
              <Users className="incentive-icon" />
              <span>Only <strong className="spots-counter">{spotsLeft}</strong> spots left</span>
            </div>
            <div className="incentive-item">
              <Gift className="incentive-icon" />
              <span>€297 value - completely free</span>
            </div>
            <div className="countdown-timer">
              <Clock className="timer-icon" />
              <span className="timer-label">Free access ends in:</span>
              <div className="timer-display">
                <div className="timer-unit">
                  <span className="timer-number">{timeLeft.hours.toString().padStart(2, '0')}</span>
                  <span className="timer-text">hrs</span>
                </div>
                <span className="timer-separator">:</span>
                <div className="timer-unit">
                  <span className="timer-number">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                  <span className="timer-text">min</span>
                </div>
                <span className="timer-separator">:</span>
                <div className="timer-unit">
                  <span className="timer-number">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                  <span className="timer-text">sec</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div 
          className="signup-form-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {submitStatus === 'success' ? (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <CheckCircle className="success-icon" />
                <h3>Welcome to the Course!</h3>
                <p>
                  Thank you for signing up! We'll notify you as soon as the course is ready. 
                  Check your email for next steps.
                </p>
                <button 
                  className="reset-button"
                  onClick={() => setSubmitStatus(null)}
                >
                  Sign Up Another Student
                </button>
              </motion.div>
            ) : (
              <motion.form 
                className="signup-form"
                onSubmit={handleSubmit(onSubmit)}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Name field */}
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    <User className="label-icon" />
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className={`form-input ${errors.name ? 'error' : dirtyFields.name && !errors.name ? 'success' : ''}`}
                    placeholder="Enter your full name"
                    {...register('name')}
                  />
                  {errors.name && (
                    <span className="error-message">
                      <AlertCircle className="error-icon" />
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email field */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <Mail className="label-icon" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={`form-input ${errors.email ? 'error' : dirtyFields.email && !errors.email ? 'success' : ''}`}
                    placeholder="your.email@university.edu"
                    {...register('email')}
                  />
                  {errors.email && (
                    <span className="error-message">
                      <AlertCircle className="error-icon" />
                      {errors.email.message}
                    </span>
                  )}
                </div>



                {/* GDPR Consent + Course Updates (auto-checked) */}
                <div className="form-group gdpr-consent">
                  <div className="checkbox-group auto-checked">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        className="checkbox-input"
                        defaultChecked={true}
                        {...register('gdprConsentAndUpdates')}
                      />
                      <span className="checkbox-custom"></span>
                      <span className="consent-text">
                        <Lock className="consent-icon" />
                        <p>
                          I want to receive course updates and consent to data processing according to the <a href="https://michaelmacher.com/privacy" className="privacy-link" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and Austrian/EU GDPR regulations.
                        </p>
                      </span>
                    </label>
                  </div>

                <p className="form-disclaimer">
                  <Lock className="disclaimer-icon" />
                  Your data is secure and will only be used to notify you about the course. 
                  No spam, unsubscribe anytime.
                </p>
                </div>

                                {/* Optional AI Tips */}
                                <div className="form-group checkboxes">
                  <div className="checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        className="checkbox-input"
                        {...register('wantTips')}
                      />
                      <span className="checkbox-custom"></span>
                      Send me AI productivity tips and study hacks by email. I can unsubscribe anytime.
                    </label>
                  </div>
                </div>

                {/* Submit button */}
                <button 
                  type="submit" 
                  className={`submit-button ${(!watchedValues.email || isSubmitting) ? 'disabled' : ''}`}
                  disabled={!watchedValues.email || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="submit-icon spinning" />
                      Securing Your Spot...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="submit-icon" />
                      Get FREE Access Now
                    </>
                  )}
                </button>

                {submitStatus === 'error' && (
                  <motion.div 
                    className="error-message-box"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <AlertCircle className="error-icon" />
                    Something went wrong. Please try again or contact support.
                  </motion.div>
                )}

              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default SignupForm 