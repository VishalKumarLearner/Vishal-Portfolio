import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  BarChart3,
  Code,
  Database,
  Sparkles,
  Brain,
  Users,
  MessageSquare,
  Target,
} from 'lucide-react'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      icon: BarChart3,
      title: 'Analytics & Tracking',
      gradient: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'Google Analytics 4', level: 98 },
        { name: 'Google Tag Manager', level: 97 },
        { name: 'Enhanced Ecommerce', level: 95 },
        { name: 'Google Ads Tracking', level: 94 },
        { name: 'Enhanced Conversions', level: 93 },
        { name: 'Cross Domain Tracking', level: 92 },
        { name: 'Data Layer Implementation', level: 96 },
        { name: 'Custom Event Tracking', level: 95 },
        { name: 'Analytics Auditing', level: 90 },
        { name: 'Analytics Debugging', level: 94 },
      ],
    },
    {
      icon: Code,
      title: 'Development',
      gradient: 'from-green-500 to-green-600',
      skills: [
        { name: 'JavaScript', level: 92 },
        { name: 'React', level: 88 },
        { name: 'Node.js', level: 85 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 93 },
        { name: 'PHP', level: 82 },
        { name: 'REST APIs', level: 87 },
        { name: 'Git/GitHub', level: 90 },
      ],
    },
    {
      icon: Database,
      title: 'CMS & Platforms',
      gradient: 'from-purple-500 to-purple-600',
      skills: [
        { name: 'Shopify', level: 90 },
        { name: 'WordPress', level: 92 },
        { name: 'Magento', level: 85 },
        { name: 'Wix', level: 88 },
        { name: 'HubSpot', level: 86 },
        { name: 'Squarespace', level: 84 },
        { name: 'BigCommerce', level: 87 },
      ],
    },
    {
      icon: Sparkles,
      title: 'Emerging Technologies',
      gradient: 'from-yellow-500 to-yellow-600',
      skills: [
        { name: 'Prompt Engineering', level: 88 },
        { name: 'Generative AI', level: 85 },
        { name: 'BigQuery', level: 80 },
        { name: 'Data Studio/Looker', level: 83 },
        { name: 'Server-Side Tracking', level: 82 },
      ],
    },
  ]

  const softSkills = [
    { icon: Brain, name: 'Problem Solving', description: 'Expert at debugging complex analytics issues' },
    { icon: Users, name: 'Team Collaboration', description: 'Cross-functional team coordination' },
    { icon: MessageSquare, name: 'Communication', description: 'Technical concepts to stakeholders' },
    { icon: Target, name: 'Attention to Detail', description: 'Precise implementation and testing' },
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
    <section id="skills" className="section-padding bg-background">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive technical capabilities honed through 6000+ implementations
          </p>
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="glass-hover rounded-2xl p-8"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center`}>
                  <category.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold font-poppins text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                        className={`h-full bg-gradient-to-r ${category.gradient} rounded-full relative overflow-hidden`}
                      >
                        <motion.div
                          animate={{
                            x: ['0%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-3xl font-bold font-poppins mb-8 text-center">
            Professional <span className="gradient-text">Competencies</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass-hover rounded-xl p-6 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <skill.icon className="text-white" size={32} />
                </div>
                <h4 className="text-xl font-bold font-poppins mb-2 text-white">
                  {skill.name}
                </h4>
                <p className="text-gray-400 text-sm">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 glass rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-bold font-poppins mb-8 text-center text-white">
            Specialization Highlights
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">98%</div>
              <div className="text-gray-400">Analytics Expertise</div>
              <p className="text-sm text-gray-500 mt-2">GA4 & GTM mastery</p>
            </div>
            <div className="text-center border-x border-gray-700">
              <div className="text-5xl font-bold gradient-text mb-2">6000+</div>
              <div className="text-gray-400">Implementations</div>
              <p className="text-sm text-gray-500 mt-2">Proven track record</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">7+</div>
              <div className="text-gray-400">CMS Platforms</div>
              <p className="text-sm text-gray-500 mt-2">Platform versatility</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
