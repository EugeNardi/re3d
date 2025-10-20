import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Trash2, RefreshCw, Package, Printer, ArrowRight } from 'lucide-react'

const CircularEconomy = () => {
  const steps = [
    {
      icon: Trash2,
      title: 'Recolección',
      description: 'Recuperamos botellas plásticas PET de centros de reciclaje certificados',
      color: 'from-red-500 to-red-600',
      number: '01',
    },
    {
      icon: RefreshCw,
      title: 'Procesamiento',
      description: 'Limpieza, trituración y extrusión del material con tecnología de punta',
      color: 'from-blue-500 to-blue-600',
      number: '02',
    },
    {
      icon: Package,
      title: 'Producción',
      description: 'Transformación en filamento de alta calidad con control riguroso',
      color: 'from-yellow-500 to-orange-600',
      number: '03',
    },
    {
      icon: Printer,
      title: 'Creación',
      description: 'Tus impresiones 3D dan nueva vida al plástico reciclado',
      color: 'from-primary-500 to-primary-600',
      number: '04',
    },
  ]

  return (
    <section id="nosotros" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 via-white to-primary-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-100 rounded-full mb-6">
              <RefreshCw className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">
                Economía Circular
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Del residuo a la{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                innovación
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Nuestro proceso circular transforma botellas plásticas en filamentos de alta calidad
            </p>
          </motion.div>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-red-200 via-blue-200 via-yellow-200 to-primary-200 -translate-y-1/2 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Card */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                    {/* Number Badge */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">{step.number}</span>
                    </div>

                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} shadow-lg mb-6`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <ArrowRight className="w-6 h-6 text-gray-300 rotate-90" />
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-full shadow-lg">
            <RefreshCw className="w-5 h-5" />
            <span className="font-semibold">El ciclo se repite infinitamente</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CircularEconomy
