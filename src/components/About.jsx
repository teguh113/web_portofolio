import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Instagram, Github, Linkedin, Twitter, MessageCircle, ArrowRight } from 'lucide-react'

export default function About() {
  // Mouse parallax motion values
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs for parallax
  const springConfig = { damping: 30, stiffness: 200 }
  const mouseX = useSpring(x, springConfig)
  const mouseY = useSpring(y, springConfig)

  // Transform values for parallax effect
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5])
  const imgX = useTransform(mouseX, [-0.5, 0.5], [-20, 20])
  const imgY = useTransform(mouseY, [-0.5, 0.5], [-20, 20])

  const handleMouseMove = (e) => {
    // Disable parallax on mobile/small screens for performance
    if (window.innerWidth < 1024) return;
    
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseXPos = e.clientX - rect.left
    const mouseYPos = e.clientY - rect.top

    x.set(mouseXPos / width - 0.5)
    y.set(mouseYPos / height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section
      id="about"
      className="relative min-h-0 lg:min-h-screen py-4 lg:py-24 flex items-center overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-500"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Gradient & Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(248,250,252,1)_0%,rgba(241,245,249,1)_100%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,1)_0%,rgba(2,6,23,1)_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-[80px] md:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-500/5 dark:bg-indigo-600/10 rounded-full blur-[80px] md:blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 mt-0">
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-0 lg:gap-12 lg:min-h-[600px]">

          {/* Left: Introduction & Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left z-30 lg:pr-20 mb-8 lg:mb-0"
          >
            <span className="text-primary-600 dark:text-blue-400 font-bold tracking-[0.2em] mb-4 block text-[10px] sm:text-xs md:text-sm">
              HELLO I AM
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-2 md:mb-8 tracking-tighter text-slate-900 dark:text-white">
              Teguh <br className="hidden sm:block" />
              Susilo
            </h1>

          </motion.div>

          {/* Center: Profile Image (Responsive Positioning) */}
          <div className="relative lg:absolute lg:inset-0 flex justify-center items-center pointer-events-none z-20 mb-8 lg:mb-0">
            <motion.div
              style={{ x: imgX, y: imgY, rotateX, rotateY, perspective: 1000 }}
              className="relative w-full max-w-[240px] sm:max-w-xs md:max-w-md lg:max-w-4xl h-full flex justify-center items-center"
            >
              <div className="relative group w-full h-full flex justify-center items-center">
                {/* Glow behind image */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] sm:w-[200px] md:w-[400px] h-[120px] sm:h-[200px] md:h-[400px] bg-blue-500/10 dark:bg-blue-500/20 blur-[60px] md:blur-[120px] rounded-full opacity-60 pointer-events-none" />

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full h-auto aspect-square sm:aspect-[3/4] lg:aspect-auto lg:h-[85vh] overflow-hidden pointer-events-auto"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)'
                  }}
                >
                  <img
                    src="images/teguh.png"
                    alt="TEGUH"
                    className="w-full h-full object-contain filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right: Description & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 lg:max-w-xs z-30 lg:pl-10 space-y-4 md:space-y-10 text-center lg:text-right"
          >
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold border-b border-slate-200 dark:border-white/10 pb-2 inline-block text-slate-900 dark:text-white">
                About Me
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-lg">
                A student who believes that every learning process and achievement is worth sharing. As a technology enthusiast and lifelong learner, I strive to grow and make a positive impact through my work.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                Find me on
              </span>
              <div className="flex gap-4 justify-center lg:justify-end">
                {[
                  { icon: <MessageCircle size={20} />, href: "https://wa.me/6282279523747" },
                  { icon: <Instagram size={20} />, href: "https://www.instagram.com/teguh_susilo1" },
                  { icon: <Github size={20} />, href: "https://github.com/teguh113" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className="p-3 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/70 hover:text-primary-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all bg-white dark:bg-white/5 backdrop-blur-sm"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] md:text-[25rem] font-bold text-slate-200/[0.3] dark:text-white/[0.01] select-none pointer-events-none uppercase transition-colors">
        TEGUH
      </div>

      <div className="absolute top-0 right-10 h-full w-[1px] bg-gradient-to-b from-transparent via-slate-200 dark:via-white/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-10 h-full w-[1px] bg-gradient-to-b from-transparent via-slate-200 dark:via-white/5 to-transparent pointer-events-none" />
    </section>
  )
}
