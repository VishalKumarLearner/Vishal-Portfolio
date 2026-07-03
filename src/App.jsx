import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Analytics from './components/Analytics'
import Experience from './components/Experience'
import CaseStudies from './components/CaseStudies'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 2000)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <div className="relative">
      <div className="grid-bg fixed inset-0 z-0" />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Analytics />
        <Experience />
        <CaseStudies />
        <Skills />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
