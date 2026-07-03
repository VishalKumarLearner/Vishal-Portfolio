import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, CheckCircle, ExternalLink } from 'lucide-react'

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const certifications = [
    {
      title: 'Google Analytics Certified',
      issuer: 'Google',
      icon: '🎯',
      description: 'Advanced proficiency in Google Analytics platform',
      gradient: 'from-blue-500 to-blue-600',
      skills: ['GA4', 'Analytics', 'Reporting', 'Attribution'],
    },
    {
      title: 'Google Ads Certified',
      issuer: 'Google',
      icon: '📊',
      description: 'Expert in Google Ads conversion tracking and optimization',
      gradient: 'from-green-500 to-green-600',
      skills: ['Google Ads', 'Conversion Tracking', 'ROI', 'Campaign Management'],
    },
    {
      title: 'Google Tag Manager Expert',
      issuer: 'Google',
      icon: '🏷️',
      description: 'Advanced GTM implementation and tag management',
      gradient: 'from-purple-500 to-purple-600',
      skills: ['GTM', 'Tag Management', 'DataLayer', 'Triggers'],
    },
    {
      title: 'Digital Analytics Professional',
      issuer: 'Industry Certification',
      icon: '📈',
      description: 'Comprehensive digital analytics expertise',
      gradient: 'from-red-500 to-red-600',
      skills: ['Web Analytics', 'Data Analysis', 'KPIs', 'Optimization'],
    },
    {
      title: 'Enhanced Ecommerce Specialist',
      issuer: 'Professional Certification',
      icon: '🛒',
      description: 'Expert in ecommerce tracking and optimization',
      gradient: 'from-yellow-500 to-yellow-600',
      skills: ['Ecommerce', 'Product Tracking', 'Revenue Attribution', 'Funnel Analysis'],
    },
    {
      title: 'JavaScript Developer',
      issuer: 'Professional Certification',
      icon: '💻',
      description: 'Advanced JavaScript programming and implementation',
      gradient: 'from-teal-500 to-teal-600',
      skills: ['JavaScript', 'ES6+', 'DOM Manipulation', 'Custom Events'],
    },
  ]

  const achievements = [
    'Subject Matter Expert at Cognizant',
    '6000+ Successful Implementations',
    'Enterprise-Level Client Experience',
    'Multi-Platform Analytics Expertise',
    'GA4 Migration Specialist',
    'Cross-Domain Tracking Expert',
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
    <section id="certifications" className="section-padding bg-gradient-to-b from-background to-card">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Professional certifications validating expertise in digital analytics and development
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-hover rounded-2xl p-8 relative overflow-hidden group cursor-pointer"
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              {/* Icon */}
              <div className="text-6xl mb-4">{cert.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold font-poppins mb-2 text-white">
                {cert.title}
              </h3>

              {/* Issuer */}
              <div className="flex items-center gap-2 mb-4">
                <Award className="text-primary" size={20} />
                <span className="text-gray-400">{cert.issuer}</span>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6">
                {cert.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-background/50 rounded-full text-xs text-gray-300 border border-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Verify Link */}
              <div className={`mt-6 pt-6 border-t border-gray-700 flex items-center justify-between text-primary opacity-0 group-hover:opacity-100 transition-opacity`}>
                <span className="text-sm font-semibold">View Certificate</span>
                <ExternalLink size={18} />
              </div>

              {/* Bottom Border */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Professional Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-2xl p-8 md:p-12"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <Award className="text-white" size={32} />
            </div>
            <div>
              <h3 className="text-3xl font-bold font-poppins text-white">
                Professional Achievements
              </h3>
              <p className="text-gray-400">Milestones and recognitions throughout my career</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-3 bg-background/50 rounded-xl p-4 border border-gray-700 hover:border-primary transition-colors"
              >
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <span className="text-gray-300 font-medium">{achievement}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 grid md:grid-cols-4 gap-6"
        >
          {[
            { number: '6+', label: 'Certifications', icon: Award },
            { number: '4+', label: 'Years Experience', icon: CheckCircle },
            { number: '6000+', label: 'Projects', icon: CheckCircle },
            { number: '99%', label: 'Success Rate', icon: CheckCircle },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="glass rounded-xl p-6 text-center"
            >
              <stat.icon className="text-primary mx-auto mb-3" size={32} />
              <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
