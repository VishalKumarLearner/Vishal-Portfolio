import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Building2, Calendar, MapPin, ChevronRight } from 'lucide-react'

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      company: 'Cognizant',
      position: 'Subject Matter Expert',
      location: 'Bengaluru, India',
      period: '2023 - Present',
      current: true,
      description: 'Leading analytics implementation strategies and providing expert consultation for enterprise clients.',
      responsibilities: [
        'Serving as SME for Google Analytics 4 and Google Tag Manager implementations',
        'Leading GA4 migration projects for enterprise clients across multiple industries',
        'Architecting complex data layer implementations for sophisticated tracking requirements',
        'Providing expert consultation on enhanced ecommerce and conversion tracking strategies',
        'Mentoring junior team members on analytics best practices and implementation standards',
        'Conducting analytics audits and optimization for high-traffic enterprise websites',
        'Managing cross-functional teams for large-scale analytics deployments',
        'Developing documentation and training materials for analytics implementations',
      ],
      achievements: [
        'Successfully led 100+ GA4 migration projects',
        'Reduced implementation time by 40% through standardized processes',
        'Achieved 99% client satisfaction rating',
        'Recognized as top performer in analytics practice',
      ],
      technologies: ['Google Analytics 4', 'GTM', 'JavaScript', 'Enhanced Ecommerce', 'BigQuery', 'Data Studio'],
    },
    {
      company: 'Regalix',
      position: 'Senior Web Developer',
      location: 'Bengaluru, India',
      period: '2022 - 2023',
      current: false,
      description: 'Advanced analytics implementations and full-stack development for digital marketing campaigns.',
      responsibilities: [
        'Implemented Google Analytics and Tag Manager for 2000+ client websites',
        'Developed custom JavaScript solutions for complex tracking requirements',
        'Created and optimized enhanced ecommerce tracking across multiple platforms',
        'Configured Google Ads conversion tracking and remarketing strategies',
        'Built custom dashboards and reporting solutions using Data Studio',
        'Performed analytics debugging and troubleshooting for client issues',
        'Collaborated with marketing teams to align tracking with campaign objectives',
        'Integrated analytics with various CMS platforms including Shopify and WordPress',
      ],
      achievements: [
        'Implemented analytics for 2000+ websites',
        'Improved data accuracy by 35% through enhanced tracking',
        'Developed reusable GTM templates saving 50+ hours monthly',
      ],
      technologies: ['Google Analytics', 'GTM', 'React', 'Node.js', 'Shopify', 'WordPress'],
    },
    {
      company: 'Provab Technosoft',
      position: 'Senior Web Developer',
      location: 'Bengaluru, India',
      period: '2021 - 2022',
      current: false,
      description: 'Full-stack development with focus on analytics integration and tracking implementation.',
      responsibilities: [
        'Implemented Google Analytics tracking for web applications and websites',
        'Developed responsive web applications using React and modern JavaScript',
        'Integrated analytics tracking into e-commerce platforms',
        'Created custom tracking solutions using GTM and JavaScript',
        'Optimized website performance and analytics data collection',
        'Collaborated with designers to implement pixel-perfect UIs',
        'Implemented RESTful APIs for data collection and reporting',
        'Provided technical support for analytics-related client queries',
      ],
      achievements: [
        'Built analytics tracking for 1500+ websites',
        'Reduced page load time by 45% through optimization',
        'Developed analytics SDK used across multiple projects',
      ],
      technologies: ['Google Analytics', 'JavaScript', 'React', 'PHP', 'MySQL', 'GTM'],
    },
    {
      company: 'Furthergrow Technologies',
      position: 'Web Developer',
      location: 'Bengaluru, India',
      period: '2020 - 2021',
      current: false,
      description: 'Started career focusing on web development and digital analytics implementation.',
      responsibilities: [
        'Implemented basic to intermediate Google Analytics tracking',
        'Developed websites using HTML, CSS, JavaScript, and WordPress',
        'Configured Google Tag Manager for client websites',
        'Created landing pages optimized for conversion tracking',
        'Performed website maintenance and updates',
        'Assisted in e-commerce platform development',
        'Learned advanced analytics concepts and implementation techniques',
        'Supported senior developers in complex analytics projects',
      ],
      achievements: [
        'Successfully completed 500+ analytics implementations',
        'Achieved 100% on-time project delivery',
        'Promoted within 10 months for exceptional performance',
      ],
      technologies: ['Google Analytics', 'HTML5', 'CSS3', 'JavaScript', 'WordPress', 'GTM'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
    },
  }

  return (
    <section id="experience" className="section-padding bg-background">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            4+ years of expertise in digital analytics and web development across leading organizations
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-hover rounded-2xl p-8 relative overflow-hidden"
            >
              {/* Current Badge */}
              {exp.current && (
                <div className="absolute top-4 right-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-full text-white text-sm font-semibold">
                    Current
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold font-poppins text-white mb-2">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-primary text-xl font-semibold mb-3">
                      <Building2 size={24} />
                      {exp.company}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <p className="text-gray-300 mt-4 text-lg">{exp.description}</p>
              </div>

              {/* Responsibilities */}
              <div className="mb-6">
                <h4 className="text-xl font-bold font-poppins text-white mb-4">
                  Key Responsibilities
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <div key={respIndex} className="flex items-start gap-2">
                      <ChevronRight className="text-primary mt-1 flex-shrink-0" size={18} />
                      <span className="text-gray-300 text-sm">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-xl font-bold font-poppins text-white mb-4">
                  Key Achievements
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-lg font-bold font-poppins text-white mb-3">
                  Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-lg text-sm text-gray-300 font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
