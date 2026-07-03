import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  BarChart3,
  ShoppingCart,
  Target,
  Link,
  Bug,
  TrendingUp,
  CheckCircle,
  ExternalLink,
} from 'lucide-react'

const CaseStudies = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedCase, setSelectedCase] = useState(null)

  const caseStudies = [
    {
      icon: BarChart3,
      title: 'Enterprise GA4 Migration',
      category: 'Analytics Migration',
      gradient: 'from-blue-500 to-blue-600',
      challenge: 'A Fortune 500 retail company needed to migrate from Universal Analytics to GA4 before the sunset deadline. They had 50+ properties across multiple regions with complex custom implementations, custom dimensions, and integrated third-party systems.',
      solution: 'Developed a comprehensive migration strategy including data mapping, implementation roadmap, and parallel tracking setup. Created custom event taxonomy aligned with their business KPIs and implemented server-side tracking for enhanced data accuracy.',
      implementation: [
        'Audited existing Universal Analytics implementation across all 50+ properties',
        'Designed new GA4 event architecture with 120+ custom events',
        'Implemented parallel tracking to validate data accuracy',
        'Created custom BigQuery integration for advanced reporting',
        'Migrated all custom dimensions and metrics to GA4 equivalents',
        'Set up custom audiences and conversion events',
        'Implemented consent mode for GDPR compliance',
        'Trained internal teams on new GA4 interface and reporting',
      ],
      outcome: '100% successful migration completed 2 months ahead of deadline. Achieved 98% data parity between UA and GA4. Enhanced data collection resulted in 40% more actionable insights. Client gained advanced predictive analytics capabilities through BigQuery integration.',
      metrics: [
        { label: 'Properties Migrated', value: '50+' },
        { label: 'Custom Events', value: '120+' },
        { label: 'Data Accuracy', value: '98%' },
        { label: 'Timeline Savings', value: '2 Months' },
      ],
      technologies: ['Google Analytics 4', 'BigQuery', 'GTM', 'JavaScript', 'Consent Mode', 'Server-Side Tracking'],
    },
    {
      icon: ShoppingCart,
      title: 'Enhanced Ecommerce Tracking',
      category: 'Ecommerce Analytics',
      gradient: 'from-green-500 to-green-600',
      challenge: 'A multi-brand ecommerce platform struggled with incomplete transaction data and inability to track customer journey across product views, cart actions, and checkout. They were losing visibility into revenue attribution and product performance.',
      solution: 'Implemented comprehensive enhanced ecommerce tracking using GA4 and GTM, covering the complete customer funnel from product discovery to post-purchase. Built robust data layer architecture to capture all critical ecommerce events with product-level granularity.',
      implementation: [
        'Architected comprehensive ecommerce data layer structure',
        'Implemented product impression tracking with scroll depth',
        'Set up detailed cart action tracking (add, remove, view cart)',
        'Configured multi-step checkout funnel tracking',
        'Implemented purchase and transaction tracking with product details',
        'Added refund tracking for accurate revenue reporting',
        'Set up product list performance tracking',
        'Created custom reports for merchandising insights',
      ],
      outcome: 'Achieved 100% ecommerce tracking coverage across all user touchpoints. Product team gained visibility into top performers and underperformers. Marketing team could optimize campaigns based on accurate revenue attribution. Identified $500K in previously untracked revenue.',
      metrics: [
        { label: 'Tracking Coverage', value: '100%' },
        { label: 'Revenue Identified', value: '$500K' },
        { label: 'Product Events', value: '15+' },
        { label: 'Funnel Accuracy', value: '99%' },
      ],
      technologies: ['GA4 Ecommerce', 'Enhanced Ecommerce', 'GTM', 'JavaScript', 'Data Layer', 'Custom Reports'],
    },
    {
      icon: Target,
      title: 'Google Ads Conversion Optimization',
      category: 'Conversion Tracking',
      gradient: 'from-red-500 to-red-600',
      challenge: 'An enterprise SaaS company was spending $2M annually on Google Ads but had inaccurate conversion tracking. They couldn\'t optimize campaigns effectively due to missing conversions, duplicate tracking, and inability to track multi-touch attribution.',
      solution: 'Rebuilt entire conversion tracking infrastructure using enhanced conversions, server-side tracking, and proper GTM implementation. Implemented first-party data hashing for enhanced conversion accuracy while maintaining user privacy.',
      implementation: [
        'Audited existing Google Ads conversion tracking setup',
        'Removed duplicate conversion tags causing inflated metrics',
        'Implemented enhanced conversions with user data hashing',
        'Set up server-side conversion tracking for reliability',
        'Configured conversion value tracking for revenue optimization',
        'Implemented offline conversion imports for lead tracking',
        'Set up cross-device conversion tracking',
        'Created custom attribution models in GA4',
      ],
      outcome: 'Eliminated all duplicate conversions and achieved 35% increase in tracked conversions through enhanced accuracy. Client optimized ad spend allocation based on reliable data, resulting in 28% improvement in ROAS. Server-side tracking reduced data loss by 40%.',
      metrics: [
        { label: 'Conversion Accuracy', value: '+35%' },
        { label: 'ROAS Improvement', value: '28%' },
        { label: 'Data Loss Reduction', value: '40%' },
        { label: 'Annual Ad Spend', value: '$2M' },
      ],
      technologies: ['Google Ads', 'Enhanced Conversions', 'GTM Server-Side', 'Conversion API', 'Data Hashing', 'GA4'],
    },
    {
      icon: Link,
      title: 'Complex Cross-Domain Tracking',
      category: 'Multi-Domain Analytics',
      gradient: 'from-purple-500 to-purple-600',
      challenge: 'A financial services company operated across 8 different domains (main site, subdomains, payment gateway, partner sites) and couldn\'t track complete user journeys. Sessions broke at domain boundaries, leading to inflated user counts and lost attribution.',
      solution: 'Implemented sophisticated cross-domain tracking strategy using GTM, custom JavaScript, and GA4 configuration. Ensured seamless session continuity across all touchpoints while maintaining data security and privacy compliance.',
      implementation: [
        'Mapped complete user journey across all 8 domains',
        'Configured GTM cross-domain tracking with auto-link domains',
        'Implemented custom linker parameter handling',
        'Set up referral exclusions to prevent session breaks',
        'Configured cookie domain settings for proper data sharing',
        'Implemented secure parameter passing for sensitive domains',
        'Added fallback tracking for edge cases',
        'Validated session continuity through comprehensive testing',
      ],
      outcome: 'Achieved 100% session continuity across all domains. User count accuracy improved by 45% as duplicate sessions were eliminated. Marketing attribution became 60% more accurate. Client could finally see complete customer journey from awareness to conversion.',
      metrics: [
        { label: 'Domains Linked', value: '8' },
        { label: 'Session Continuity', value: '100%' },
        { label: 'User Count Accuracy', value: '+45%' },
        { label: 'Attribution Accuracy', value: '+60%' },
      ],
      technologies: ['Cross-Domain Tracking', 'GTM', 'GA4', 'JavaScript', 'Cookie Management', 'URL Parameters'],
    },
    {
      icon: Bug,
      title: 'Critical Analytics Debugging',
      category: 'Troubleshooting',
      gradient: 'from-orange-500 to-orange-600',
      challenge: 'An ecommerce client experienced sudden 70% drop in reported revenue in GA4 after a website redesign. Transaction data was missing, events were firing incorrectly, and stakeholders were making decisions based on incomplete data.',
      solution: 'Conducted comprehensive debugging session using browser developer tools, GTM preview mode, and GA4 DebugView. Identified multiple implementation issues introduced during redesign and systematically resolved each issue with proper testing.',
      implementation: [
        'Used Chrome DevTools to analyze network requests and data layer',
        'Leveraged GTM Preview mode to identify non-firing tags',
        'Utilized GA4 DebugView for real-time event validation',
        'Discovered incorrect dataLayer.push timing causing data loss',
        'Fixed dynamic remarketing tag parameter issues',
        'Resolved event naming conflicts between development and GTM',
        'Corrected ecommerce purchase event structure',
        'Implemented comprehensive testing protocol for future changes',
      ],
      outcome: 'Restored 100% of missing revenue tracking within 48 hours. Identified and fixed 12 critical tracking issues. Prevented estimated $3M in lost revenue visibility. Implemented monitoring alerts to catch future issues proactively.',
      metrics: [
        { label: 'Resolution Time', value: '48 Hours' },
        { label: 'Issues Fixed', value: '12' },
        { label: 'Revenue Restored', value: '100%' },
        { label: 'Revenue Impact', value: '$3M' },
      ],
      technologies: ['Chrome DevTools', 'GTM Debug', 'GA4 DebugView', 'JavaScript Console', 'Network Analysis', 'Tag Assistant'],
    },
    {
      icon: TrendingUp,
      title: 'Advanced Data Layer Architecture',
      category: 'Technical Implementation',
      gradient: 'from-teal-500 to-teal-600',
      challenge: 'A media publishing platform with 500+ content creators needed sophisticated tracking for content performance, user engagement, and monetization events. Their existing implementation was fragmented with inconsistent data collection.',
      solution: 'Designed and implemented enterprise-grade data layer architecture with standardized event taxonomy, comprehensive documentation, and automated validation. Created scalable framework that could accommodate future tracking needs.',
      implementation: [
        'Designed comprehensive data layer specification document',
        'Created standardized event naming convention across all properties',
        'Implemented automated data layer validation using custom scripts',
        'Built custom JavaScript library for consistent event firing',
        'Set up content grouping and categorization hierarchy',
        'Implemented scroll tracking and video engagement metrics',
        'Created user engagement scoring model',
        'Developed documentation portal for content creators',
      ],
      outcome: 'Achieved 100% data consistency across all properties. Content creators could track performance in real-time. Monetization team gained granular revenue attribution. Implementation time for new tracking reduced by 70% through reusable components.',
      metrics: [
        { label: 'Data Consistency', value: '100%' },
        { label: 'Properties Covered', value: '500+' },
        { label: 'Custom Events', value: '80+' },
        { label: 'Time Savings', value: '70%' },
      ],
      technologies: ['Data Layer', 'JavaScript', 'GTM', 'GA4', 'Custom Events', 'Automated Testing'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  return (
    <section id="case-studies" className="section-padding bg-gradient-to-b from-card to-background">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            Case <span className="gradient-text">Studies</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Real-world analytics implementations delivering measurable business impact
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -10 }}
              onClick={() => setSelectedCase(study)}
              className="glass-hover rounded-2xl p-8 cursor-pointer relative overflow-hidden group"
            >
              {/* Category Badge */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-background/80 rounded-full text-xs text-gray-300">
                  {study.category}
                </span>
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${study.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <study.icon className="text-white" size={32} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold font-poppins mb-4 text-white">
                {study.title}
              </h3>

              {/* Challenge Preview */}
              <p className="text-gray-400 mb-6 line-clamp-3">
                {study.challenge}
              </p>

              {/* Metrics Preview */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {study.metrics.slice(0, 2).map((metric, metricIndex) => (
                  <div key={metricIndex} className="glass rounded-lg p-3 text-center">
                    <div className="text-lg font-bold gradient-text">{metric.value}</div>
                    <div className="text-xs text-gray-400">{metric.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center justify-between text-primary font-semibold">
                <span>View Full Case Study</span>
                <ExternalLink size={20} />
              </div>

              {/* Bottom Border */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${study.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Modal for Full Case Study */}
        <AnimatePresence>
          {selectedCase && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
              onClick={() => setSelectedCase(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-3xl p-8 md:p-12 max-w-4xl w-full my-8 relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                >
                  ✕
                </button>

                {/* Header */}
                <div className="flex items-start gap-6 mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${selectedCase.gradient} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <selectedCase.icon className="text-white" size={40} />
                  </div>
                  <div className="flex-1">
                    <span className="px-3 py-1 bg-background rounded-full text-sm text-gray-300 inline-block mb-3">
                      {selectedCase.category}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-2">
                      {selectedCase.title}
                    </h3>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {selectedCase.metrics.map((metric, index) => (
                    <div key={index} className="glass rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold gradient-text mb-1">{metric.value}</div>
                      <div className="text-sm text-gray-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Content Sections */}
                <div className="space-y-8">
                  {/* Challenge */}
                  <div>
                    <h4 className="text-2xl font-bold font-poppins text-white mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">1</div>
                      Challenge
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{selectedCase.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="text-2xl font-bold font-poppins text-white mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">2</div>
                      Solution
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{selectedCase.solution}</p>
                  </div>

                  {/* Implementation */}
                  <div>
                    <h4 className="text-2xl font-bold font-poppins text-white mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">3</div>
                      Implementation Steps
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedCase.implementation.map((step, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={18} />
                          <span className="text-gray-300 text-sm">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outcome */}
                  <div>
                    <h4 className="text-2xl font-bold font-poppins text-white mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">4</div>
                      Business Outcome
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{selectedCase.outcome}</p>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-xl font-bold font-poppins text-white mb-4">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCase.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className={`px-4 py-2 bg-gradient-to-r ${selectedCase.gradient} rounded-lg text-white text-sm font-semibold`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default CaseStudies
