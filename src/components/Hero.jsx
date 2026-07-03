import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, ChevronDown, BarChart3, TrendingUp, Target, Zap } from 'lucide-react'

const Hero = () => {
  const [typedText, setTypedText] = useState('')
  const fullText = 'Google Analytics 4 & Google Tag Manager Specialist'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    { icon: TrendingUp, value: '4+', label: 'Years Experience' },
    { icon: Target, value: '6000+', label: 'Websites Implemented' },
    { icon: BarChart3, value: 'Enterprise', label: 'Analytics Expert' },
    { icon: Zap, value: 'GA4', label: 'Certified Specialist' },
  ]

  const floatingIcons = [
    { Icon: BarChart3, delay: 0, duration: 6 },
    { Icon: TrendingUp, delay: 1, duration: 7 },
    { Icon: Target, delay: 2, duration: 8 },
    { Icon: Zap, delay: 1.5, duration: 6.5 },
  ]

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToProjects = () => {
    document.querySelector('#case-studies')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDownloadResume = () => {
    // Create a link to download resume
    const link = document.createElement('a')
    link.href = '/resume.pdf' // You'll need to add your resume PDF to the public folder
    link.download = 'Vishal_Kumar_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      {floatingIcons.map(({ Icon, delay, duration }, index) => (
        <motion.div
          key={index}
          className="absolute text-primary opacity-10"
          style={{
            left: `${20 + index * 20}%`,
            top: `${30 + index * 10}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Icon size={80} />
        </motion.div>
      ))}

      <div className="container-custom relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 glass rounded-full mb-6"
            >
              <span className="text-primary font-semibold text-sm">✨ Available for Analytics Consulting</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold font-poppins mb-6 leading-tight"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Vishal Kumar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4 min-h-[80px]">
                {typedText}
                <span className="animate-pulse">|</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Senior Digital Analytics Consultant at <span className="text-primary font-semibold">Cognizant</span> with 4+ years of expertise
                in GA4, GTM, Enhanced Ecommerce, and Conversion Tracking. Trusted by enterprise clients for
                delivering data-driven solutions across <span className="text-secondary font-semibold">6000+ websites</span>.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadResume}
                className="btn-primary flex items-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToProjects}
                className="btn-secondary"
              >
                View Projects
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="btn-secondary flex items-center gap-2"
              >
                <Mail size={20} />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <stat.icon className="text-primary mx-auto mb-2" size={32} />
                  <div className="text-2xl font-bold font-poppins text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden md:block"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 opacity-20"
            >
              <div className="w-full h-full border-2 border-primary rounded-full" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border-2 border-secondary rounded-full" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 border-2 border-accent rounded-full" />
            </motion.div>

            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10 glass rounded-2xl p-8 glow-on-hover"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">GA4 Analytics</h3>
                    <p className="text-sm text-gray-400">Real-time tracking</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                    <BarChart3 className="text-white" size={32} />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Implementations</span>
                    <span className="text-white font-semibold">98%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '98%' }}
                      transition={{ duration: 2, delay: 1 }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">GTM Expertise</span>
                    <span className="text-white font-semibold">95%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '95%' }}
                      transition={{ duration: 2, delay: 1.2 }}
                      className="h-full bg-gradient-to-r from-secondary to-accent rounded-full"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Data Layer</span>
                    <span className="text-white font-semibold">92%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      transition={{ duration: 2, delay: 1.4 }}
                      className="h-full bg-gradient-to-r from-accent to-cta rounded-full"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Total Projects</span>
                    <motion.span
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 2 }}
                      className="text-2xl font-bold gradient-text"
                    >
                      6000+
                    </motion.span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown className="text-primary" size={40} />
      </motion.div>
    </section>
  )
}

export default Hero
