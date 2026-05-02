import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, ExternalLink, X, Calendar, Award, Medal, Star } from 'lucide-react'

const achievements = [
  {
    id: 1,
    title: 'Internasional Student Community Service (ISCE)',
    issuer: 'Institut Teknologi Sumatera',
    date: '2025',
    image: 'images/prestasi1.jpg', // Placeholder image path
    description: 'ISCE atau KKN Bersama Internasional adalah program pengabdian masyarakat yang melibatkan mahasiswa dari berbagai kampus untuk bekerja sama dalam proyek sosial, pendidikan, atau pembangunan di suatu wilayah tertentu. Program ini bertujuan meningkatkan kepedulian global, kemampuan kolaborasi lintas budaya, serta memberikan kontribusi nyata bagi masyarakat lokal melalui pendekatan internasional.',
    link: '#',
    icon: <Star className="text-yellow-500" />
  },
  {
    id: 2,
    title: 'JUARA 1 SCRABBLE',
    issuer: 'SMAN 1 PRINGSEWU',
    date: '2023',
    image: 'images/prestasi2.jpeg', // Placeholder image path
    description: 'Juara 1 Scrabble adalah pemain yang berhasil meraih skor tertinggi dalam pertandingan dengan kemampuan unggul dalam menyusun kata dari huruf acak. Prestasi ini menunjukkan penguasaan kosakata yang luas, strategi penempatan kata yang efektif, serta ketelitian dalam memanfaatkan nilai setiap huruf dan posisi di papan permainan.',
    link: '#',
    icon: <Award className="text-blue-500" />
  },
  {
    id: 3,
    title: 'JUARA 3 SCRABBLE',
    issuer: 'Universitas Bandar Lampung',
    date: '2022',
    image: 'images/prestasi3.jpeg', // Placeholder image path
    description: 'Berhasil meraih posisi ketiga dalam sebuah kompetisi permainan Scrabble, yaitu permainan menyusun kata dari huruf-huruf yang tersedia untuk memperoleh skor tertinggi. Pencapaian ini menunjukkan kemampuan yang baik dalam kosakata, strategi, serta kecepatan berpikir dalam menyusun kata secara efektif.',
    link: '#',
    icon: <Medal className="text-emerald-500" />
  },
  {
    id: 4,
    title: 'JUARA 3 OSN MATEMATIKA TINGKAT KABUPATEN',
    issuer: 'DINAS PENDIDIKAN',
    date: '2019',
    image: 'images/prestasi4.jpeg', // Placeholder image path
    description: 'Juara 3 OSN Matematika tingkat kabupaten jenjang SMP merupakan prestasi akademik yang menunjukkan kemampuan siswa dalam memahami, menganalisis, dan menyelesaikan soal matematika tingkat olimpiade. Pencapaian ini mencerminkan penguasaan konsep yang kuat, ketelitian dalam berpikir logis, serta daya saing yang tinggi di antara peserta terbaik dari berbagai sekolah di tingkat kabupaten.',
    link: '#',
    icon: <Trophy className="text-purple-500" />
  }
]

export default function Achievements() {
  const [selectedAchievement, setSelectedAchievement] = useState(null)

  return (
    <section id="achievements" className="section-padding bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 mb-6"
          >
            <Trophy size={32} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Major <span className="gradient-text">Achievements</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto"
          >
            Showcasing awards, honors, and verified victories that highlight my commitment to technical excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedAchievement(item)}
              className="glass p-3 rounded-3xl cursor-pointer group hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-slate-200 dark:border-slate-800">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-amber-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                  {item.icon}
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">Award</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{item.issuer}</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:gradient-text transition-all duration-300 line-clamp-2">{item.title}</h3>
              <div className="flex items-center gap-3 text-[10px] md:text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  {item.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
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
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-500 hover:text-red-500 transition-all z-50 shadow-xl border border-slate-200 dark:border-slate-700 hover:scale-110 active:scale-95"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="overflow-y-auto h-full p-8 md:p-12">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden mb-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative">
                  <img src={selectedAchievement.image} alt={selectedAchievement.title} className="w-full h-full object-cover" />
                  <div className="absolute top-6 right-6 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl">
                    {selectedAchievement.icon}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedAchievement.title}</h2>
                    <p className="text-slate-500 font-medium">{selectedAchievement.issuer} • {selectedAchievement.date}</p>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  {selectedAchievement.description}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-6 p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600">
                      <Trophy size={20} />
                    </div>
                    <span className="font-bold text-sm">Verified Recognition</span>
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
