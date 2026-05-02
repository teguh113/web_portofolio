import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ExternalLink, X, Calendar, ShieldCheck } from 'lucide-react'

const certifications = [
  {
    id: 1,
    title: 'Mikrotik Dasar',
    issuer: 'IDN-Networkers (IDN.ID)',
    date: '2025',
    image: '/images/sertifikat1.jpg',
    description: 'Course Mikrotik Dasar dari IDN Networkers adalah pelatihan untuk pemula yang membahas dasar-dasar jaringan dan konfigurasi router MikroTik, seperti IP addressing, DHCP, NAT, dan firewall.',
    credentialId: 'IDN-1754489910-182-62454',
    link: 'https://lms.idn.id/cert-verification/'
  },
  {
    id: 2,
    title: 'Jaringan Dasar',
    issuer: 'IDN-Networkers (IDN.ID)',
    date: '2026',
    image: '/images/sertifikat2.jpg',
    description: 'Course Jaringan Dasar dari IDN Networkers adalah pembelajaran untuk pemula yang membahas konsep dasar jaringan komputer, seperti jenis jaringan, perangkat (router, switch), IP addressing, dan protokol TCP/IP.',
    credentialId: 'IDN-1774706925-180-62454',
    link: 'https://lms.idn.id/cert-verification/'
  },
  /*{
    id: 3,
    title: 'Cloud Infrastructure Associate',
    issuer: 'Cloud Academy',
    date: '2023',
    image: '/images/cert_cloud.png',
    description: 'Expertise in designing and deploying scalable cloud infrastructures with a focus on network security and performance.',
    credentialId: 'CA-INFRA-4455',
    link: '#'
  }*/
]

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <section id="certifications" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex p-3 rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-6"
          >
            <Award size={32} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Training <span className="gradient-text">Certifications</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto"
          >
            My specialized training and verified expertise in the fields of Telecommunications and Systems Engineering.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedCert(cert)}
              className="glass p-3 md:p-6 rounded-3xl cursor-pointer group hover:border-primary-500/50 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-slate-200 dark:border-slate-800">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck size={16} className="text-primary-600" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{cert.issuer}</span>
              </div>
              <h3 className="text-sm md:text-xl font-bold mb-3 group-hover:gradient-text transition-all duration-300 line-clamp-2">{cert.title}</h3>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  {cert.date}
                </div>
                <div className="flex items-center gap-1 font-mono text-xs">
                  ID: {cert.credentialId}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certification Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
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
              className="glass max-w-2xl w-full max-h-[90vh] overflow-hidden rounded-3xl relative flex flex-col"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-500 hover:text-red-500 transition-all z-50 shadow-xl border border-slate-200 dark:border-slate-700 hover:scale-110 active:scale-95"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="overflow-y-auto h-full p-8 md:p-12">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden mb-8 border border-slate-200 dark:border-slate-800 shadow-2xl">
                  <img src={selectedCert.image} alt={selectedCert.title} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600">
                    <Award size={24} />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold">{selectedCert.title}</h2>
                    <p className="text-slate-500 font-medium">{selectedCert.issuer} • Issued {selectedCert.date}</p>
                  </div>
                </div>
                
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  {selectedCert.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-6 p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Credential ID</div>
                    <div className="font-mono text-sm">{selectedCert.credentialId}</div>
                  </div>
                  <a href={selectedCert.link} className="btn-primary flex items-center gap-2 py-2 text-sm">
                    Verify Credential <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
