import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageSquare, Instagram } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Kolom Informasi Kontak */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Let's Talk About <span className="gradient-text">Your Project</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
              Have a revolutionary idea or just want to chat about technology? Don't hesitate to reach out. I'm always open to new opportunities and collaborations.
            </p>

            {/* List Detail Kontak */}
            <div className="space-y-8 mb-10">
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 shadow-lg text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">My Email</div>
                  <div className="text-lg font-bold">teguhsusilo656@gmail.com</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 shadow-lg text-secondary-600 group-hover:bg-secondary-600 group-hover:text-white transition-all duration-300">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">WhatsApp</div>
                  <div className="text-lg font-bold">0822-7952-3747</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 shadow-lg text-slate-600 group-hover:bg-slate-600 group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">Location</div>
                  <div className="text-lg font-bold">Remote / GMT+7</div>
                </div>
              </div>
            </div>

            {/* Link Media Sosial */}
            <div className="flex gap-4">
              {[
                { icon: <Github size={20} />, href: 'https://github.com/teguh113' },
                { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/teguh-susilo-19b412404' },
                { icon: <Instagram size={20} />, href: 'https://www.instagram.com/teguh_susilo1' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-slate-600 dark:text-slate-400"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Kolom Formulir Kontak */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-6 sm:p-8 md:p-10 rounded-3xl"
          >
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 ml-1">NAME</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 ml-1">EMAIL</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 ml-1">SUBJECT</label>
                <input
                  type="text"
                  placeholder="Project Inquiry"
                  className="w-full px-5 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 ml-1">MESSAGE</label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full px-5 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none"
                ></textarea>
              </div>
              {/* Send Message Button */}
              <button className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-lg">
                <Send size={20} /> Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
