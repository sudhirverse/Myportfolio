import { motion, useInView } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

// Custom Typewriter component
function TypewriterText({ text, delay = 0, start = false }) {
  const [displayedText, setDisplayedText] = useState('')
  
  useEffect(() => {
    if (!start) return;
    
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, i + 1))
        i++
        if (i >= text.length) clearInterval(interval)
      }, 30) // Typing speed
      
      return () => clearInterval(interval)
    }, delay)
    
    return () => clearTimeout(timeout)
  }, [text, delay, start])

  return <span>{displayedText}</span>
}

export default function CurrentWork() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="current-work" className="py-20" ref={sectionRef}>
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary">05.</span> What I'm Building Now
        <div className="h-[1px] bg-border flex-grow ml-4 max-w-xs"></div>
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-border"
      >
        {/* Terminal Header */}
        <div className="bg-[#2d2d2d] dark:bg-[#1e1e1e] px-4 py-3 flex items-center gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="mx-auto text-[#8b8b8b] text-sm flex items-center gap-2 font-mono">
            <Terminal size={14} /> sy273@workspace:~
          </div>
        </div>

        {/* Terminal Body */}
        <div className="bg-[#1e1e1e] dark:bg-[#0a0a0a] p-6 font-mono text-sm md:text-base text-gray-300 min-h-[200px]">
          <div className="mb-4">
            <span className="text-green-400">sy273@macbook</span>
            <span className="text-white">:</span>
            <span className="text-blue-400">~/projects</span>
            <span className="text-white">$ </span>
            <span className="text-white">
              <TypewriterText text="status --current" delay={500} start={isInView} />
            </span>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.5, duration: 0.2 }}
          >
            <p className="text-yellow-300 mb-2">Fetching current active project...</p>
            <div className="border-l-2 border-primary/50 pl-4 py-2 mt-4 space-y-2">
              <p><span className="text-blue-300 font-bold">Building:</span> <span className="text-white">AI Jarvis Assistant (Cinematic HUD)</span></p>
              <p><span className="text-blue-300 font-bold">Tech:</span> <span className="text-white">LLM + Node.js + Three.js + React</span></p>
              <p><span className="text-blue-300 font-bold">Status:</span> <span className="text-emerald-400 animate-pulse">● In Progress</span></p>
              <p><span className="text-blue-300 font-bold">Details:</span> <span className="text-gray-400">Implementing real-time voice waveforms and a glassmorphic command center.</span></p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 2.5, duration: 0.2 }}
            className="mt-6 flex items-center"
          >
            <span className="text-green-400">sy273@macbook</span>
            <span className="text-white">:</span>
            <span className="text-blue-400">~/projects</span>
            <span className="text-white">$</span>
            <span className="ml-2 inline-block w-2 h-5 bg-gray-400 animate-pulse"></span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
