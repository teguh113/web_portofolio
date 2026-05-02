import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, X, ChevronRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Pembuatan antena triple-band',
    category: 'antena',
    image: 'images/proyek1.png',
    description: 'Desain antena ini menggabungkan circular ring, Y-shaped strip, dan defected ground plane untuk menghasilkan tiga mode resonansi tanpa menambah ukuran. Antena menggunakan substrat FR4 berukuran 38 × 25 mm dengan ketebalan 1,6 mm, serta feed line 50 Ω (lebar 2,4 mm dan panjang 12,06 mm). Circular ring menghasilkan resonansi pada 2,5 GHz dan 5,5 GHz, Y-strip menambah resonansi 3,5 GHz, sementara defected ground plane meningkatkan matching dan membentuk pita tambahan. Hasilnya, antena memiliki return loss ≤ –10 dB, gain 1,8–2,6 dBi, dan pola radiasi yang stabil.',
    tech: ['antena', 'mikrostrip'],
    links: { github: '#', live: '#' }
  },
  /*{
    id: 2,
    title: 'Network Traffic Analyzer',
    category: 'Networking',
    image: '/images/crypto.png',
    description: 'An advanced packet analysis tool that visualizes network congestion, identifies bottlenecks, and suggests optimal routing paths.',
    tech: ['React', 'D3.js', 'Python', 'Wireshark-API'],
    links: { github: '#', live: '#' }
  },
  {
    id: 3,
    title: 'DSP Signal Toolkit',
    category: 'Signal Processing',
    image: '/images/design.png',
    description: 'A comprehensive web-based toolkit for digital signal processing, featuring real-time FFT visualization and filter design simulations.',
    tech: ['WebAudio API', 'React', 'Canvas'],
    links: { github: '#', live: '#' }
  },
  {
    id: 4,
    title: '5G Coverage Planner',
    category: 'Wireless Comms',
    image: '/images/ecommerce.png',
    description: 'A geographical mapping tool used to simulate 5G signal propagation and optimize small cell placement in urban environments.',
    tech: ['Leaflet.js', 'GIS', 'Node.js'],
    links: { github: '#', live: '#' }
  }*/
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="section-padding bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4"
            >
              Featured <span className="gradient-text">Work</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-slate-600 dark:text-slate-400 max-w-xl"
            >
              Explore my latest projects where design meets code to create exceptional digital products.
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="btn-outline flex items-center gap-2 group whitespace-nowrap"
          >
            View All Projects <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 bg-slate-100 dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 md:p-8">
                  <div className="flex gap-4">
                    <span className="p-3 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-colors">
                      <ExternalLink size={20} />
                    </span>
                    <span className="p-3 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-colors">
                      <Github size={20} />
                    </span>
                  </div>
                </div>
                <div className="absolute top-6 right-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                  {project.category}
                </div>
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:gradient-text transition-all duration-300 line-clamp-1">{project.title}</h3>
              <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="text-xs font-semibold px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-3xl relative flex flex-col"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-500 hover:text-red-500 transition-all z-50 shadow-xl border border-slate-200 dark:border-slate-700 hover:scale-110 active:scale-95"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="overflow-y-auto h-full">
                <div className="grid md:grid-cols-1 gap-0">
                  <div className="aspect-video w-full overflow-hidden">
                    <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 md:p-12">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <span className="gradient-text font-bold text-sm tracking-widest uppercase">{selectedProject.category}</span>
                      <div className="h-1 w-1 bg-slate-400 rounded-full" />
                      <span className="text-slate-500 text-sm font-medium">Completed in 2024</span>
                    </div>
                    <h2 className="text-4xl font-bold mb-6">{selectedProject.title}</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                      {selectedProject.description}
                    </p>
                    
                    <div className="mb-10">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Tech Stack Integration</h4>
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.tech.map((t, idx) => (
                          <span key={idx} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <a href={selectedProject.links.live} className="btn-primary flex items-center gap-2">
                        <ExternalLink size={18} /> Live Demo
                      </a>
                      <a href={selectedProject.links.github} className="btn-outline flex items-center gap-2">
                        <Github size={18} /> View Source
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
