import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import HireMe from './components/HireMe'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-primary-500/30 transition-colors duration-500 overflow-x-hidden">
      {/* Main Navigation Component */}
      <Navbar />
      
      {/* Main App Content */}
      <main>
        {/* Hero Section (Home) */}
        <Hero />
        {/* About Me Section */}
        <About />
        {/* Technical Skills Section */}
        <Skills />
        {/* Certifications Section */}
        <Certifications />
        {/* Achievements Section */}
        <Achievements />
        {/* Featured Projects List */}
        <Projects />
        {/* Call to Action (Hire Me) Section */}
        <HireMe />
        {/* Contact Form Section */}
        <Contact />
      </main>

      {/* Web Footer Component */}
      <Footer />
      
      {/* Background Decoration (Blurred Circles) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-secondary-500/5 rounded-full blur-[120px]" />
      </div>
    </div>
  )
}
