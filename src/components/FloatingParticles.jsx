import React from 'react'
import { motion } from 'framer-motion'

const FloatingParticles = ({ count = 20 }) => {
  const particles = Array.from({ length: count })

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, index) => {
        const size = Math.random() * 4 + 2
        const duration = Math.random() * 10 + 10
        const delay = Math.random() * 5
        const x = Math.random() * 100
        const y = Math.random() * 100

        return (
          <motion.div
            key={index}
            className="absolute rounded-full bg-primary-400/20"
            style={{
              width: size,
              height: size,
              left: `${x}%`,
              top: `${y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )
      })}
    </div>
  )
}

export default FloatingParticles
