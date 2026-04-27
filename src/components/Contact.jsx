import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="py-20 mb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Get In Touch</h2>
          <p className="text-foreground/70 max-w-xl mx-auto">
            Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            <motion.a whileHover={{ scale: 1.05 }} href="mailto:sy273899@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-transparent transition-all group relative overflow-hidden glass">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              <div className="absolute inset-[1px] bg-card rounded-xl -z-10"></div>
              <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform group-hover:bg-primary/20">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-foreground/60">Email</p>
                <p className="text-foreground font-medium">sy273899@gmail.com</p>
              </div>
            </motion.a>

            <motion.a whileHover={{ scale: 1.05 }} href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-transparent transition-all group relative overflow-hidden glass">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              <div className="absolute inset-[1px] bg-card rounded-xl -z-10"></div>
              <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform group-hover:bg-primary/20">
                <FaGithub size={24} />
              </div>
              <div>
                <p className="text-sm text-foreground/60">GitHub</p>
                <p className="text-foreground font-medium">github.com/yourusername</p>
              </div>
            </motion.a>

            <motion.a whileHover={{ scale: 1.05 }} href="https://linkedin.com/in/sudhir-yadav-26367b288" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-transparent transition-all group relative overflow-hidden glass">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              <div className="absolute inset-[1px] bg-card rounded-xl -z-10"></div>
              <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform group-hover:bg-primary/20">
                <FaLinkedin size={24} />
              </div>
              <div>
                <p className="text-sm text-foreground/60">LinkedIn</p>
                <p className="text-foreground font-medium">linkedin.com/in/sudhir-yadav-26367b288</p>
              </div>
            </motion.a>
          </div>

          <form className="space-y-4 p-6 rounded-2xl bg-card border border-border">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-1">Name</label>
              <input type="text" id="name" className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground" placeholder="Sudhir Yadav" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-1">Email</label>
              <input type="email" id="email" className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground" placeholder="sy273899@gmail.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-1">Message</label>
              <textarea id="message" rows="4" className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground resize-none" placeholder="Your message..."></textarea>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" className="w-full py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors flex justify-center items-center gap-2 shadow-lg hover:shadow-primary/50">
              Send Message <Send size={18} />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  )
}
