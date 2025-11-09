'use client'
import React from 'react'
import { motion } from 'framer-motion'
import LottieAnimation from '../components/LottieAnimation'

export default function Hero() {
  return (

    // <section className="bg-gradient-to-br from-white via-indigo-50 to-white">
    <section className="">
            <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-800/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-300/30 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Hi, I’m <span className="text-indigo-600">Muneeb</span>
            </motion.h1>

            <motion.p
              className="mt-4 text-gray-600 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              A Frontend Developer who loves building modern web interfaces.
            </motion.p>

            <motion.div
              className="mt-6 flex justify-center lg:justify-start gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <a
                href="#projects"
                className="px-4 py-2 rounded-md border transition-transform duration-300 bg-gray-50 hover:bg-gray-100 hover:scale-[1.02]"
              >
                See Projects
              </a>
              <a
                href="#contact"
                className="px-5 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition-transform duration-300 hover:scale-[1.02]"
              >
                Hire Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="ml-auto"
          >
            <LottieAnimation />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
