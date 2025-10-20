import React from 'react'
import { motion } from 'framer-motion'
import { Recycle, Shield, Zap, Award, Leaf, TrendingDown } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Recycle,
      title: 'Economía Circular',
      description: 'Transformamos residuos plásticos en recursos valiosos, cerrando el ciclo de vida del material.',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: Shield,
      title: 'Calidad Premium',
      description: 'Filamentos con tolerancia de ±0.03mm, garantizando impresiones perfectas en cada proyecto.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Alto Rendimiento',
      description: 'Propiedades mecánicas superiores que rivalizan con filamentos vírgenes tradicionales.',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      icon: TrendingDown,
      title: 'Huella de Carbono -80%',
      description: 'Reducción significativa de emisiones comparado con producción de filamento convencional.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Leaf,
      title: '100% Sostenible',
      description: 'Cada kilogramo de filamento salva aproximadamente 20 botellas plásticas del océano.',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Award,
      title: 'Certificado',
      description: 'Cumplimos con estándares internacionales de calidad y sostenibilidad ambiental.',
      color: 'from-purple-500 to-purple-600',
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
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                RE3D
              </span>
              ?
            </h2>
            <p className="text-lg text-gray-600">
              Innovación y sostenibilidad se encuentran en cada rollo de filamento
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-100/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
