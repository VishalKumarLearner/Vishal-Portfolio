import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity }
          }}
          className="inline-block mb-6"
        >
          <BarChart3 size={80} className="text-primary" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-poppins font-bold text-white mb-2"
        >
          Vishal Kumar
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 font-inter"
        >
          GA4 & GTM Specialist
        </motion.p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ delay: 0.7, duration: 1 }}
          className="h-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full mx-auto mt-6"
        />
      </motion.div>
    </div>
  )
}

export default Loader
