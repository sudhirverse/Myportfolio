import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, User } from 'lucide-react'
import { playSciFiClick } from '../utils/audio'

const responses = {
  default: "Hi! I'm Sudhir's AI assistant. Ask me about his projects, skills, or experience!",
  projects: "Sudhir has built some amazing projects, including a Weapon Detection System (YOLOv8), VoiceShield (AI emergency alert), and a Text-to-Image Generator! Check out the Projects section.",
  skills: "His core tech stack includes React, Node.js, Python, TensorFlow, PyTorch, and YOLO. He specializes in full-stack development and applied AI.",
  experience: "He recently interned at CodSoft as a Python Developer, where he built automation scripts and data processing pipelines.",
  contact: "You can reach him via email or connect on LinkedIn. The links are in the Contact section at the bottom!"
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: responses.default, sender: 'bot' }
  ])
  const [input, setInput] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = input.trim()
    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }])
    setInput('')

    // Simple mock logic to determine response
    setTimeout(() => {
      const lowerInput = userMsg.toLowerCase()
      let botMsg = responses.default

      if (lowerInput.includes('project')) botMsg = responses.projects
      else if (lowerInput.includes('skill') || lowerInput.includes('tech')) botMsg = responses.skills
      else if (lowerInput.includes('experience') || lowerInput.includes('intern')) botMsg = responses.experience
      else if (lowerInput.includes('contact') || lowerInput.includes('email')) botMsg = responses.contact

      setMessages(prev => [...prev, { text: botMsg, sender: 'bot' }])
    }, 600)
  }

  return (
    <>
      <button
        onClick={() => { playSciFiClick(); setIsOpen(true); }}
        className={`fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/30 hover:scale-110 transition-transform z-[150] ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 bg-card border border-border rounded-2xl shadow-2xl z-[150] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary p-4 flex justify-between items-center text-primary-foreground">
              <div className="flex items-center gap-2">
                <Bot size={20} />
                <span className="font-semibold">AI Assistant</span>
              </div>
              <button onClick={() => { playSciFiClick(); setIsOpen(false); }} className="hover:bg-primary-foreground/20 p-1 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="h-80 p-4 overflow-y-auto flex flex-col gap-3 bg-background/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-br-none' 
                      : 'bg-card border border-border text-foreground rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 border-t border-border bg-card flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-grow bg-background border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
              />
              <button
                type="submit"
                className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors flex-shrink-0"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
