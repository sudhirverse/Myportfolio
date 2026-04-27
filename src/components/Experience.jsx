import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary">04.</span> Experience
        <div className="h-[1px] bg-border flex-grow ml-4 max-w-xs"></div>
      </h2>

      <div className="relative border-l border-border ml-4 md:ml-6 pl-8 py-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline dot */}
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Python Developer Intern</h3>
                <h4 className="text-primary font-medium text-lg flex items-center gap-2 mt-1">
                  <Briefcase size={18} /> CodSoft
                </h4>
              </div>
              <span className="text-foreground/60 font-mono text-sm bg-background px-3 py-1 rounded-full w-fit">
                [Dates]
              </span>
            </div>

            <ul className="space-y-3 text-foreground/80">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">▶</span>
                <span>Designed and developed backend services using Python and automation scripts, improving workflow efficiency by 30%.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">▶</span>
                <span>Implemented data processing pipelines to handle large datasets, ensuring fast and reliable data extraction.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">▶</span>
                <span>Collaborated with cross-functional teams to integrate machine learning models into existing web applications.</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
