import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Activity } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'Weapon Detection System',
    description: 'Real-time AI surveillance platform that identifies potential threats with high precision to enhance security.',
    impact: [
      'Achieved ~90% detection accuracy using a custom-trained YOLOv8 model.',
      'Processed live video streams with minimal latency using OpenCV.',
      'Reduced false positives through advanced temporal filtering.'
    ],
    tech: ['YOLOv8', 'PyTorch', 'OpenCV', 'Python', 'Flask'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Text-to-Image Generator',
    description: 'Advanced Generative AI platform converting text prompts into high-quality visual assets.',
    impact: [
      'Integrated Hugging Face diffusers for state-of-the-art image generation.',
      'Optimized model inference for faster rendering times.',
      'Built a scalable backend to handle concurrent generation requests.'
    ],
    tech: ['Generative AI', 'Diffusion Models', 'Hugging Face', 'React'],
    github: '#',
    demo: '#'
  },
  {
    title: 'VoiceShield',
    description: 'AI-based emergency alert system designed to improve personal safety through automated SOS triggers.',
    impact: [
      'Implemented voice-activated triggers for hands-free emergency alerts.',
      'Integrated real-time SMS notifications via Twilio API.',
      'Ensured reliable performance in low-network conditions.'
    ],
    tech: ['Next.js', 'AI Voice Rec', 'Node.js', 'Twilio'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Learning Management System',
    description: 'Comprehensive educational platform facilitating course management and student engagement.',
    impact: [
      'Developed a secure role-based access control system.',
      'Implemented real-time chat and progress tracking features.',
      'Ensured 99% uptime with optimized database queries.'
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Smart Traffic Management',
    description: 'Computer vision system to analyze traffic density and optimize signal timings dynamically.',
    impact: [
      'Reduced simulated wait times by dynamically adjusting signals based on vehicle count.',
      'Processed multiple camera feeds simultaneously using edge computing principles.',
      'Created a comprehensive dashboard for real-time monitoring.'
    ],
    tech: ['Python', 'OpenCV', 'TensorFlow', 'React'],
    github: '#',
    demo: '#'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
}

function TiltCard({ project }) {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02 }}
      className="group relative flex flex-col justify-between p-8 rounded-2xl bg-card border border-border hover:border-transparent transition-all duration-300 overflow-hidden glass shadow-lg hover:shadow-primary/20"
    >
      {/* Animated Gradient Border using absolute positioning */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10 blur-[2px]"></div>
      <div className="absolute inset-[1px] bg-card rounded-2xl -z-10"></div>
      
      {/* Subtle glow effect inside on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <Activity size={24} />
          </div>
          <div className="flex gap-3">
            <a href={project.github} className="text-foreground/60 hover:text-primary transition-colors">
              <FaGithub size={20} />
            </a>
            <a href={project.demo} className="text-foreground/60 hover:text-primary transition-colors">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-foreground/70 mb-6">
          {project.description}
        </p>
        
        <ul className="space-y-2 mb-8">
          {project.impact.map((point, i) => (
            <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
              <span className="text-primary mt-1 text-[10px]">▶</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="relative z-10 flex flex-wrap gap-2 mt-auto" style={{ transform: "translateZ(20px)" }}>
        {project.tech.map((tech, i) => (
          <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-background border border-border text-foreground/80">
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20" style={{ perspective: "1500px" }}>
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary">03.</span> Featured Projects
        <div className="h-[1px] bg-border flex-grow ml-4 max-w-xs"></div>
      </h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {projects.map((project, index) => (
          <TiltCard key={index} project={project} />
        ))}
      </motion.div>
    </section>
  )
}
