import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageCircle, 
  X, 
  Send, 
  Brain,
  Minimize2,
  Maximize2
} from 'lucide-react'

/**
 * MichaelBot Chatbot Widget Component
 * 
 * Sticky chatbot widget that appears in bottom corner with exit-intent trigger
 */
const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [userMessage, setUserMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I'm MichaelBot 🤖 Need help structuring your thesis or beating procrastination? I'm here to help!",
      timestamp: new Date()
    }
  ])

  // Exit intent detection
  useEffect(() => {
    let exitTimeout

    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !showPopup && !isOpen) {
        setShowPopup(true)
        exitTimeout = setTimeout(() => {
          setShowPopup(false)
        }, 8000)
      }
    }

    // Scroll threshold trigger (70%)
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 70 && !showPopup && !isOpen) {
        setShowPopup(true)
        exitTimeout = setTimeout(() => {
          setShowPopup(false)
        }, 6000)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll)

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      if (exitTimeout) clearTimeout(exitTimeout)
    }
  }, [showPopup, isOpen])

  const handleSendMessage = () => {
    if (!userMessage.trim()) return

    const newMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: userMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setUserMessage('')

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        sender: 'bot',
        text: getBotResponse(userMessage),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('thesis') || lowerMessage.includes('writing')) {
      return "Great question about thesis writing! Professor Michael's M.A.K.E.R framework is perfect for this. The 'A' step (AI Templates) includes ready-to-use prompts for thesis chapters. Would you like to join the free course to get access?"
    }
    
    if (lowerMessage.includes('procrastination') || lowerMessage.includes('stuck')) {
      return "I totally understand the procrastination struggle! Professor Michael was once a procrastinator too (16 hours of crime docs instead of working 😅). The 'M' step (Mindset Reset) in our framework specifically tackles this. Ready to transform your relationship with procrastination?"
    }
    
    if (lowerMessage.includes('ai') || lowerMessage.includes('tools')) {
      return "AI tools are game-changers for students! Our course covers ChatGPT, Notion AI, Grammarly, and research tools like Elicit. The M.A.K.E.R framework shows you exactly how to use them effectively. Want to see what 500+ students are raving about?"
    }
    
    if (lowerMessage.includes('time') || lowerMessage.includes('fast')) {
      return "Time is precious! Our students typically finish their thesis in 4-8 weeks using AI strategies. Anna from TU Wien did it in 6 weeks and got a 95% grade. The countdown timer shows limited free spots available - perfect timing!"
    }
    
    return "That's a great question! Professor Michael designed this course specifically for students facing academic challenges. With proven results from 500+ students and a 95% success rate, you'll get the exact system that works. Ready to claim your free spot?"
  }

  const openChat = () => {
    setIsOpen(true)
    setShowPopup(false)
  }

  return (
    <>
      {/* Popup notification */}
      <AnimatePresence>
        {showPopup && !isOpen && (
          <motion.div
            className="chatbot-popup"
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="popup-content">
              <div className="popup-header">
                <Brain className="popup-icon" />
                <span className="popup-title">MichaelBot</span>
                <button 
                  className="popup-close"
                  onClick={() => setShowPopup(false)}
                >
                  <X size={16} />
                </button>
              </div>
              <p className="popup-message">
                Need help structuring your thesis? Chat with MichaelBot for instant guidance!
              </p>
              <button 
                className="popup-cta"
                onClick={openChat}
              >
                Start Chat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main chatbot widget */}
      <div className="chatbot-widget">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className={`chatbot-window ${isMinimized ? 'minimized' : ''}`}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Chat header */}
              <div className="chat-header">
                <div className="bot-info">
                  <div className="bot-avatar">
                    <Brain className="bot-icon" />
                  </div>
                  <div className="bot-details">
                    <h4 className="bot-name">MichaelBot</h4>
                    <p className="bot-status">Always here to help</p>
                  </div>
                </div>
                <div className="chat-controls">
                  <button 
                    className="control-btn"
                    onClick={() => setIsMinimized(!isMinimized)}
                  >
                    {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                  </button>
                  <button 
                    className="control-btn"
                    onClick={() => setIsOpen(false)}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Chat messages */}
              {!isMinimized && (
                <>
                  <div className="chat-messages">
                    {messages.map((message) => (
                      <div 
                        key={message.id} 
                        className={`message ${message.sender}`}
                      >
                        {message.sender === 'bot' && (
                          <div className="message-avatar">
                            <Brain size={16} />
                          </div>
                        )}
                        <div className="message-content">
                          <p className="message-text">{message.text}</p>
                          <span className="message-time">
                            {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat input */}
                  <div className="chat-input">
                    <input
                      type="text"
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask me about thesis writing, procrastination, or AI tools..."
                      className="message-input"
                    />
                    <button 
                      className="send-button"
                      onClick={handleSendMessage}
                      disabled={!userMessage.trim()}
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat toggle button */}
        <motion.button
          className="chat-toggle"
          onClick={() => isOpen ? setIsOpen(false) : openChat()}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
          {!isOpen && (
            <div className="chat-badge">
              <span>1</span>
            </div>
          )}
        </motion.button>
      </div>
    </>
  )
}

export default ChatbotWidget