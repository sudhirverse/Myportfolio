import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
          <span className="text-primary">01.</span> About Me
          <div className="h-[1px] bg-border flex-grow ml-4 max-w-xs"></div>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-foreground/80 leading-relaxed text-lg">
          <div>
            <p className="mb-4">
              I am a passionate AI/ML Engineer and Full Stack Developer dedicated to bridging the gap between cutting-edge artificial intelligence and scalable web applications. My focus lies in creating intelligent systems that solve real-world problems.
            </p>
            <p>
              With deep expertise in Generative AI, Computer Vision, and Deep Learning architectures, I build models that don't just sit in notebooks—they are deployed into robust, production-ready environments using modern web technologies like the MERN stack.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-2xl -rotate-3 transform border border-primary/20"></div>
            <div className="relative bg-card border border-border rounded-2xl p-6 h-full flex flex-col justify-center glass">
              <h3 className="font-semibold text-xl mb-4 text-foreground">Core Focus Areas</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Generative AI & LLMs</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  <span>Computer Vision & Deep Learning</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                  <span>Scalable Full Stack Architecture</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
