import { motion } from 'framer-motion'
import { Rocket, Send } from 'lucide-react'

export default function HireMe() {
  return (
    <section id="hiring" className="section-padding overflow-hidden relative">
      {/* Decorative Background with Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-600 to-secondary-700 -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto text-center text-white">
        {/* Rocket Icon with backglow effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative inline-flex mb-8"
        >
          <div className="absolute inset-0 bg-white/20 blur-xl rounded-full" />
          <div className="relative p-4 rounded-full bg-white/10 border border-white/20">
            <Rocket size={32} />
          </div>
        </motion.div>

        {/* Call to Action Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-6xl font-black mb-6"
        >
          Ready to Bring <br />
          Your Next Idea to Life?
        </motion.h2>

        {/* Brief Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
        >
          I'm currently available for freelance work and full-time positions. Let's create something extraordinary together.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#contact" className="px-10 py-5 bg-white text-primary-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Start a Conversation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
