import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'

const skills = [
  { name: 'React', category: 'web', size: 90 },
  { name: 'Node.js', category: 'web', size: 85 },
  { name: 'MongoDB', category: 'web', size: 80 },
  { name: 'Tailwind', category: 'web', size: 75 },
  { name: 'Express', category: 'web', size: 70 },
  { name: 'Python', category: 'language', size: 100 },
  { name: 'Java', category: 'language', size: 90 },
  { name: 'JavaScript', category: 'language', size: 95 },
  { name: 'TensorFlow', category: 'ai', size: 100 },
  { name: 'PyTorch', category: 'ai', size: 95 },
  { name: 'Hugging Face', category: 'ai', size: 85 },
  { name: 'OpenCV', category: 'ai', size: 80 },
  { name: 'YOLO', category: 'ai', size: 75 },
]

const categoryColors = {
  web: 'from-cyan-400 to-blue-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]',
  ai: 'from-purple-400 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]',
  language: 'from-emerald-400 to-green-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]',
}

export default function Skills() {
  const sceneRef = useRef(null)
  const engineRef = useRef(null)
  const [elements, setElements] = useState([])

  useEffect(() => {
    if (!sceneRef.current) return

    const { Engine, Render, Runner, World, Bodies, Mouse, MouseConstraint, Events, Composite } = Matter

    const engine = Engine.create()
    engineRef.current = engine
    const world = engine.world
    
    // Disable gravity for a floating space feel
    engine.gravity.y = 0;
    engine.gravity.x = 0;

    const width = sceneRef.current.clientWidth
    const height = 500

    // Boundaries
    const wallOptions = { 
      isStatic: true, 
      render: { visible: false },
      restitution: 0.9 
    }
    const ground = Bodies.rectangle(width / 2, height + 50, width * 2, 100, wallOptions)
    const ceiling = Bodies.rectangle(width / 2, -50, width * 2, 100, wallOptions)
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height * 2, wallOptions)
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 2, wallOptions)

    World.add(world, [ground, ceiling, leftWall, rightWall])

    // Create bubbles
    const bodies = skills.map((skill) => {
      const radius = skill.size / 2
      const x = Math.random() * (width - radius * 2) + radius
      const y = Math.random() * (height - radius * 2) + radius

      return Bodies.circle(x, y, radius, {
        restitution: 0.8, // Bounciness
        friction: 0.005,
        frictionAir: 0.02,
        density: 0.04,
        plugin: { skill } // Store custom data
      })
    })

    World.add(world, bodies)

    // Add mouse interaction
    const mouse = Mouse.create(sceneRef.current)
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    })
    World.add(world, mouseConstraint)

    // Keep mouse in sync with scrolling
    mouseConstraint.mouse.element.removeEventListener("mousewheel", mouseConstraint.mouse.mousewheel);
    mouseConstraint.mouse.element.removeEventListener("DOMMouseScroll", mouseConstraint.mouse.mousewheel);

    // Apply gentle random forces to keep them floating
    Events.on(engine, 'beforeUpdate', () => {
      bodies.forEach((body) => {
        // Very subtle random force
        if (Math.random() < 0.05) {
          const forceMagnitude = 0.001 * body.mass;
          Matter.Body.applyForce(body, body.position, {
            x: (Math.random() - 0.5) * forceMagnitude,
            y: (Math.random() - 0.5) * forceMagnitude
          });
        }
        
        // Slight pull towards center to keep them from hugging walls too much
        const dx = (width / 2) - body.position.x;
        const dy = (height / 2) - body.position.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist > width * 0.3) {
          Matter.Body.applyForce(body, body.position, {
            x: (dx / dist) * 0.0001 * body.mass,
            y: (dy / dist) * 0.0001 * body.mass
          });
        }
      })
    })

    // Run the engine
    const runner = Runner.create()
    Runner.run(runner, engine)

    // Sync DOM elements with bodies
    let animationFrame
    const updateDOM = () => {
      const updatedElements = bodies.map(body => ({
        id: body.id,
        x: body.position.x,
        y: body.position.y,
        angle: body.angle,
        skill: body.plugin.skill
      }))
      setElements(updatedElements)
      animationFrame = requestAnimationFrame(updateDOM)
    }
    updateDOM()

    // Handle resize
    const handleResize = () => {
      const newWidth = sceneRef.current.clientWidth
      Matter.Body.setPosition(rightWall, { x: newWidth + 50, y: height / 2 })
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrame)
      Runner.stop(runner)
      Engine.clear(engine)
      if (engine.world) World.clear(engine.world)
    }
  }, [])

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 relative z-20 text-white">
          <span className="text-cyan-400">02.</span> Technical Arsenal
          <div className="h-[1px] bg-white/20 flex-grow ml-4 max-w-xs"></div>
        </h2>
        
        <p className="text-gray-400 mb-8 max-w-2xl">
          Interact with the bubbles below! Grab them, throw them, and watch them collide. This physics simulation uses <code className="text-cyan-300">matter.js</code>.
        </p>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-8 relative z-20">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div> <span className="text-sm text-foreground/80">Web Dev</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div> <span className="text-sm text-foreground/80">AI/ML</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div> <span className="text-sm text-foreground/80">Languages</span></div>
        </div>

        {/* Physics Container */}
        <div 
          ref={sceneRef} 
          className="relative w-full h-[500px] border border-white/10 rounded-3xl bg-black/40 backdrop-blur-md overflow-hidden touch-none"
        >
          {elements.map(({ id, x, y, angle, skill }) => {
            const radius = skill.size / 2;
            return (
              <div
                key={id}
                className={`absolute flex items-center justify-center rounded-full glass cursor-grab active:cursor-grabbing select-none transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] bg-gradient-to-br ${categoryColors[skill.category]} opacity-90`}
                style={{
                  width: skill.size,
                  height: skill.size,
                  left: x - radius,
                  top: y - radius,
                  transform: `rotate(${angle}rad)`,
                }}
              >
                <div className="absolute inset-1 rounded-full bg-black/60 flex items-center justify-center">
                  <span className="text-center font-semibold text-sm text-white px-2 break-words leading-tight">
                    {skill.name}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
