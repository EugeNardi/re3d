import React from 'react'
import { motion } from 'framer-motion'
import { Leaf, Droplet, Wind, Sun, Heart, TreePine } from 'lucide-react'

const Sustainability = () => {
  const initiatives = [
    {
      icon: Leaf,
      title: 'Cero Residuos',
      description: 'Todos nuestros procesos están diseñados para eliminar desperdicios. Los restos de producción se reintegran al ciclo.',
      impact: '100% aprovechamiento',
    },
    {
      icon: Droplet,
      title: 'Agua Reciclada',
      description: 'Sistema de circuito cerrado que reutiliza el 95% del agua utilizada en el proceso de limpieza.',
      impact: '500K litros/año ahorrados',
    },
    {
      icon: Wind,
      title: 'Aire Limpio',
      description: 'Reducción significativa de emisiones comparado con producción de plástico virgen.',
      impact: '80% menos CO₂',
    },
    {
      icon: Sun,
      title: 'Energía Solar',
      description: 'Nuestra planta funciona con 70% de energía renovable proveniente de paneles solares.',
      impact: '200 MWh limpios/año',
    },
    {
      icon: TreePine,
      title: 'Reforestación',
      description: 'Por cada tonelada de filamento vendido, plantamos 10 árboles en zonas deforestadas.',
      impact: '5,000 árboles plantados',
    },
    {
      icon: Heart,
      title: 'Impacto Social',
      description: 'Trabajamos con cooperativas de recicladores, mejorando condiciones laborales y salarios justos.',
      impact: '50 familias beneficiadas',
    },
  ]

  return (
    <section id="sostenibilidad" className="py-20 md:py-32 bg-gradient-to-br from-primary-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-100 rounded-full mb-6">
              <Leaf className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">
                Compromiso Ambiental
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Sostenibilidad en{' '}
              <span className="bg-gradient-to-r from-green-600 to-primary-600 bg-clip-text text-transparent">
                cada paso
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Nuestro compromiso va más allá del reciclaje. Construimos un futuro sostenible.
            </p>
          </motion.div>
        </div>

        {/* Initiatives Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {initiatives.map((initiative, index) => {
            const Icon = initiative.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-primary-200 transition-all duration-300 h-full">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-green-600 shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {initiative.description}
                  </p>

                  {/* Impact Badge */}
                  <div className="inline-flex items-center px-3 py-1.5 bg-primary-50 text-primary-700 text-sm font-semibold rounded-lg">
                    {initiative.impact}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Certificaciones y Reconocimientos
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Cumplimos con los más altos estándares internacionales de calidad y sostenibilidad
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['ISO 14001', 'B Corp', 'Carbon Neutral', 'Fair Trade', 'Ocean Plastic'].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white font-semibold hover:bg-white/20 transition-all"
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Sustainability
