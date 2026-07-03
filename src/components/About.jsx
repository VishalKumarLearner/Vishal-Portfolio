import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Lightbulb, Target, TrendingUp, CheckCircle } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const timeline = [
    { year: '2020', title: 'Started Journey', desc: 'Began career in web development and digital analytics' },
    { year: '2021', title: 'Analytics Focus', desc: 'Specialized in Google Analytics and Tag Manager' },
    { year: '2022', title: 'Enterprise Level', desc: 'Started handling large-scale enterprise implementations' },
    { year: '2023', title: 'GA4 Migration', desc: 'Led GA4 migration projects for major clients' },
    { year: '2024', title: 'SME Role', desc: 'Promoted to Subject Matter Expert at Cognizant' },
    { year: '2025', title: 'Industry Leader', desc: '6000+ successful implementations and growing' },
  ]

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      desc: 'Delivering premium quality in every analytics implementation',
    },
    {
      icon: Users,
      title: 'Client-Focused',
      desc: 'Understanding business needs and providing tailored solutions',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      desc: 'Staying ahead with latest analytics trends and technologies',
    },
    {
      icon: Target,
      title: 'Precision',
      desc: 'Accurate data tracking and meticulous implementation',
    },
  ]

  const achievements = [
    'Successfully implemented GA4 for 6000+ websites',
    'Expert in Enhanced Ecommerce tracking across platforms',
    'Specialized in complex cross-domain tracking setups',
    'Proficient in Google Ads conversion tracking and optimization',
    'Advanced JavaScript implementation for custom events',
    'Deep expertise in data layer architecture',
    'Experienced across all major CMS platforms',
    'Proven track record with enterprise-level clients',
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
    <section id="about" className="section-padding bg-background">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Transforming businesses through data-driven analytics and strategic implementation
          </p>
        </motion.div>

        {/* Professional Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold font-poppins mb-6">
              <TrendingUp className="inline-block mr-3 text-primary" size={36} />
              My Journey
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I'm a passionate <span className="text-primary font-semibold">Google Analytics 4 and Google Tag Manager Specialist</span> with
                over 4 years of experience helping businesses unlock the power of their data.
              </p>
              <p>
                Currently serving as a <span className="text-secondary font-semibold">Subject Matter Expert at Cognizant</span>, I've had the
                privilege of supporting more than <span className="text-accent font-semibold">6000+ website analytics implementations</span> for
                enterprise clients across diverse industries.
              </p>
              <p>
                My expertise spans the entire analytics ecosystem - from GA4 migration and GTM implementation to Enhanced Ecommerce tracking,
                Google Ads conversion optimization, and complex JavaScript-based tracking solutions. I specialize in data layer architecture,
                cross-domain tracking, and debugging analytics issues that others find challenging.
              </p>
              <p>
                What sets me apart is my unique combination of <span className="text-primary font-semibold">deep analytics expertise</span> and
                <span className="text-secondary font-semibold"> full-stack development skills</span>. This allows me to implement sophisticated
                tracking solutions that bridge the gap between marketing needs and technical execution.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold font-poppins mb-6">
              <CheckCircle className="inline-block mr-3 text-secondary" size={36} />
              Key Achievements
            </h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start gap-3 glass-hover rounded-lg p-3"
                >
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-300">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold font-poppins mb-12 text-center">
            Professional <span className="gradient-text">Timeline</span>
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="glass-hover rounded-xl p-6">
                      <div className="text-primary font-bold text-xl mb-2">{item.year}</div>
                      <h4 className="text-white font-semibold text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                    <div className="w-6 h-6 bg-white rounded-full" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <h3 className="text-3xl font-bold font-poppins mb-12 text-center">
            Core <span className="gradient-text">Values</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass-hover rounded-xl p-6 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-white" size={32} />
                </div>
                <h4 className="text-xl font-bold font-poppins mb-2 text-white">{value.title}</h4>
                <p className="text-gray-400">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
