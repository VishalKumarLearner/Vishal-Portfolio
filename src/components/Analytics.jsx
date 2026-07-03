import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  BarChart3,
  Tag,
  ShoppingCart,
  Target,
  Link,
  Sparkles,
  Layers,
  Search,
  Bug,
} from 'lucide-react'

const Analytics = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const expertise = [
    {
      icon: BarChart3,
      title: 'Google Analytics 4',
      description: 'Expert in GA4 implementation, migration from Universal Analytics, event tracking, custom dimensions, and advanced reporting configurations.',
      skills: ['GA4 Setup', 'Event Tracking', 'Custom Reports', 'Conversions', 'Audiences'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Tag,
      title: 'Google Tag Manager',
      description: 'Advanced GTM implementation including tag setup, trigger configuration, variable management, and container optimization for maximum performance.',
      skills: ['Container Setup', 'Tag Configuration', 'Triggers & Variables', 'DataLayer', 'Testing'],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: ShoppingCart,
      title: 'Enhanced Ecommerce',
      description: 'Complete enhanced ecommerce tracking implementation for product impressions, clicks, cart actions, checkout process, and transaction data.',
      skills: ['Product Tracking', 'Cart Events', 'Checkout Flow', 'Transactions', 'Refunds'],
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Target,
      title: 'Google Ads Tracking',
      description: 'Conversion tracking setup for Google Ads campaigns, remarketing tag implementation, and ROI measurement for advertising performance.',
      skills: ['Conversion Setup', 'Remarketing', 'Dynamic Tags', 'ROI Tracking', 'Campaign Attribution'],
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Link,
      title: 'Cross Domain Tracking',
      description: 'Complex cross-domain tracking implementation ensuring seamless user journey tracking across multiple domains and subdomains.',
      skills: ['Domain Linking', 'Referral Exclusions', 'Session Continuity', 'Cookie Management', 'URL Parameters'],
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Sparkles,
      title: 'Enhanced Conversions',
      description: 'Implementation of enhanced conversions using first-party data to improve conversion measurement accuracy and campaign optimization.',
      skills: ['First-Party Data', 'Hashing', 'Consent Mode', 'Privacy Compliance', 'Data Quality'],
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: Layers,
      title: 'Data Layer Implementation',
      description: 'Strategic data layer architecture design and implementation for structured data collection and seamless tag management.',
      skills: ['Architecture Design', 'JavaScript Events', 'Custom Events', 'Data Structure', 'Integration'],
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: Search,
      title: 'Analytics Audits',
      description: 'Comprehensive analytics audits to identify tracking gaps, data quality issues, and optimization opportunities for better insights.',
      skills: ['Setup Review', 'Data Quality', 'Tag Health', 'Recommendations', 'Documentation'],
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Bug,
      title: 'Analytics Debugging',
      description: 'Expert troubleshooting of analytics issues including tag firing problems, data discrepancies, and implementation errors.',
      skills: ['Tag Assistant', 'Console Debugging', 'Network Analysis', 'Issue Resolution', 'Testing'],
      color: 'from-orange-500 to-orange-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  return (
    <section id="analytics" className="section-padding bg-gradient-to-b from-background to-card">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            Analytics <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive digital analytics solutions backed by 6000+ successful implementations
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-hover rounded-2xl p-8 relative overflow-hidden group"
            >
              {/* Gradient Overlay on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="text-white" size={32} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold font-poppins mb-4 text-white">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {item.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-background/50 rounded-full text-xs text-gray-300 border border-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover Effect Border */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold font-poppins mb-4 text-white">
              Need Analytics Implementation Support?
            </h3>
            <p className="text-gray-400 mb-8 text-lg">
              Let's discuss how I can help optimize your digital analytics infrastructure
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-lg px-8 py-4"
            >
              Get in Touch
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Analytics
