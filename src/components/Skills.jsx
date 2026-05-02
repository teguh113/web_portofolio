import { motion } from 'framer-motion'
import { Code, Database, Globe, Layers, Smartphone, Cpu } from 'lucide-react'

const skills = [
  { name: 'Network Architecture', icon: <Globe size={24} />, level: 90, color: 'from-blue-500 to-cyan-500' },
  { name: 'Signal Processing', icon: <Cpu size={24} />, level: 80, color: 'from-purple-500 to-indigo-500' },
  { name: 'IoT Systems', icon: <Smartphone size={24} />, level: 85, color: 'from-secondary-500 to-pink-500' },
  { name: 'Cloud Computing', icon: <Database size={24} />, level: 75, color: 'from-orange-500 to-yellow-500' },
  { name: 'Wireless Comms', icon: <Layers size={24} />, level: 70, color: 'from-emerald-500 to-teal-500' },
  { name: 'Full-Stack Dev', icon: <Code size={24} />, level: 85, color: 'from-primary-500 to-secondary-500' },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            My Tech <span className="gradient-text">Stack</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto"
          >
            I use the latest tools and frameworks to build exceptional digital experiences.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-4 md:p-8 rounded-3xl group hover:border-primary-500/50 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className={`p-5 rounded-2xl bg-gradient-to-br ${skill.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                <div className="w-8 h-8 flex items-center justify-center">
                  {skill.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold group-hover:gradient-text transition-colors duration-300">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
