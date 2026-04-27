import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Download, ChevronRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

export default function Hero() {
  const containerRef = useRef(null)
  
  // Mouse parallax setup
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const { left, top, width, height } = containerRef.current.getBoundingClientRect()
    // Values between -0.5 and 0.5
    const x = (e.clientX - left) / width - 0.5
    const y = (e.clientY - top) / height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  // Smooth springs for parallax
  const springConfig = { damping: 25, stiffness: 100, mass: 0.5 }
  const xSpring = useSpring(mouseX, springConfig)
  const ySpring = useSpring(mouseY, springConfig)

  // Background moves slightly opposite to mouse
  const bgX = useTransform(xSpring, [-0.5, 0.5], ['2%', '-2%'])
  const bgY = useTransform(ySpring, [-0.5, 0.5], ['2%', '-2%'])

  // Foreground panel moves with the mouse
  const panelX = useTransform(xSpring, [-0.5, 0.5], ['-3%', '3%'])
  const panelY = useTransform(ySpring, [-0.5, 0.5], ['-3%', '3%'])
  const panelRotateX = useTransform(ySpring, [-0.5, 0.5], ['5deg', '-5deg'])
  const panelRotateY = useTransform(xSpring, [-0.5, 0.5], ['-5deg', '5deg'])

  return (
    <section 
      id="hero" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0) }}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-16"
      style={{ perspective: '1000px' }}
    >
      {/* Immersive Background */}
      <motion.div 
        style={{ x: bgX, y: bgY, scale: 1.05 }}
        className="absolute inset-0 w-full h-full -z-20"
      >
        <img 
          src="/hero-bg.png" 
          alt="Developer Workspace" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/60 dark:bg-black/70 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_60%)]"></div>
      </motion.div>

      {/* Floating Glass Panel */}
      <motion.div
        style={{ 
          x: panelX, 
          y: panelY, 
          rotateX: panelRotateX, 
          rotateY: panelRotateY,
          transformStyle: 'preserve-3d'
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-4xl mx-4 p-8 md:p-12 rounded-3xl glass border border-border/50 shadow-2xl bg-black/40 backdrop-blur-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" style={{ transform: 'translateZ(50px)' }}>
          
          {/* Profile Picture Section */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative w-48 h-48 md:w-56 md:h-56 group">
              {/* Rotating Glow Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              ></motion.div>
              
              {/* Image Container */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative w-full h-full rounded-full p-1 bg-gradient-to-tr from-cyan-400 to-purple-600 shadow-2xl overflow-hidden"
              >
                <div className="w-full h-full rounded-full bg-card overflow-hidden">
                  <img 
                    src="/profile.jpg" 
                    alt="Sudhir Yadav" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback */}
                  <div className="hidden flex-col items-center justify-center w-full h-full text-foreground/50 text-sm p-4 text-center bg-black/50">
                    Missing /profile.jpg
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Text Content */}
          <div className="md:col-span-8 text-center md:text-left">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="inline-block px-4 py-1 mb-4 rounded-full bg-primary/20 text-blue-300 border border-primary/30 text-xs md:text-sm font-semibold tracking-wider uppercase backdrop-blur-md cursor-default shadow-[0_0_15px_rgba(59,130,246,0.3)]"
            >
              AI/ML Engineer & Full Stack Dev
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 text-white drop-shadow-lg">
              Sudhir <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-none">Yadav</span>
            </h1>
            
            <p className="text-base md:text-lg text-gray-300 mb-8 max-w-xl leading-relaxed">
              Building intelligent systems using Generative AI, Deep Learning, and the MERN stack. I turn complex neural networks into scalable, real-world solutions.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] transition-shadow"
              >
                View Projects <ChevronRight size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/20 text-white font-medium hover:bg-white/10 transition-colors"
              >
                <Download size={18} /> Resume
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full glass border border-white/20 text-white hover:text-cyan-400 hover:border-cyan-400/50 transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              >
                <FaGithub size={20} />
              </motion.a>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}
