import React from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  BarChart3,
  Heart,
  ArrowUp,
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#analytics' },
    { name: 'Experience', href: '#experience' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ]

  const services = [
    'Google Analytics 4',
    'Google Tag Manager',
    'Enhanced Ecommerce',
    'Google Ads Tracking',
    'Cross Domain Tracking',
    'Analytics Audits',
    'Data Layer Implementation',
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vishal-aryans-91b039176/',
      gradient: 'from-blue-600 to-blue-700',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/VishalKumarLearner',
      gradient: 'from-gray-600 to-gray-700',
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:vishalaryans72@gmail.com',
      gradient: 'from-red-500 to-red-600',
    },
    {
      icon: Phone,
      label: 'Phone',
      href: 'tel:+919304252196',
      gradient: 'from-green-500 to-green-600',
    },
  ]

  return (
    <footer className="bg-gradient-to-b from-background to-card relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10">
          <BarChart3 size={100} className="text-primary" />
        </div>
        <div className="absolute bottom-10 right-10">
          <BarChart3 size={100} className="text-secondary" />
        </div>
      </div>

      <div className="container-custom relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <BarChart3 className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-poppins text-white">Vishal Kumar</h3>
                <p className="text-xs text-gray-400">GA4 & GTM Specialist</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Senior Digital Analytics Consultant specializing in Google Analytics 4, Google Tag Manager,
              and enterprise analytics implementations.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} className="text-primary" />
                Bengaluru, India
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail size={16} className="text-primary" />
                vishalaryans72@gmail.com
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Phone size={16} className="text-primary" />
                +91 9304252196
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold font-poppins text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-primary transition-colors cursor-pointer inline-block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold font-poppins text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xl font-bold font-poppins text-white mb-6">Connect With Me</h4>
            <p className="text-gray-400 mb-6 text-sm">
              Let's connect and discuss how I can help with your analytics needs.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className={`w-full h-12 bg-gradient-to-br ${social.gradient} rounded-lg flex items-center justify-center cursor-pointer`}
                  title={social.label}
                >
                  <social.icon className="text-white" size={20} />
                </motion.a>
              ))}
            </div>

            {/* Newsletter / CTA */}
            <div className="glass rounded-lg p-4">
              <p className="text-sm text-gray-300 mb-3">Available for consulting projects</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#contact')}
                className="btn-primary w-full text-sm"
              >
                Get In Touch
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Vishal Kumar. All rights reserved. Built with{' '}
              <Heart className="inline text-red-500" size={14} /> using React & Tailwind CSS
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span>Google Analytics Specialist</span>
              <span className="hidden md:inline">•</span>
              <span>6000+ Implementations</span>
              <span className="hidden md:inline">•</span>
              <span>Enterprise Expert</span>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg cursor-pointer z-40"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUp className="text-white" size={24} />
        </motion.button>
      </div>
    </footer>
  )
}

export default Footer
