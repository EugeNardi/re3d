import React from 'react'
import { motion } from 'framer-motion'
import { Check, ShoppingCart, Sparkles } from 'lucide-react'

const Products = () => {
  const products = [
    {
      name: 'Eco PET Básico',
      price: '24.99',
      color: 'Natural',
      colorHex: '#E8E8E8',
      features: [
        'Filamento 1.75mm ±0.03mm',
        '1kg por rollo',
        'PET 100% reciclado',
        'Temperatura: 220-240°C',
        'Ideal para prototipos',
      ],
      popular: false,
    },
    {
      name: 'Eco PET Premium',
      price: '34.99',
      color: 'Colores Variados',
      colorHex: '#22C55E',
      features: [
        'Filamento 1.75mm ±0.02mm',
        '1kg por rollo',
        'PET reciclado + aditivos',
        'Mayor resistencia',
        'Acabado superior',
        '12 colores disponibles',
      ],
      popular: true,
    },
    {
      name: 'Eco PET Pro',
      price: '44.99',
      color: 'Edición Especial',
      colorHex: '#3B82F6',
      features: [
        'Filamento 1.75mm ±0.02mm',
        '1kg por rollo',
        'Máxima resistencia',
        'Propiedades técnicas mejoradas',
        'Para aplicaciones exigentes',
        'Soporte técnico incluido',
      ],
      popular: false,
    },
  ]

  return (
    <section id="productos" className="py-20 md:py-32 bg-white">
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
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">
                Nuestros Productos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Filamentos para cada{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                necesidad
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Calidad premium con conciencia ambiental
            </p>
          </motion.div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Popular Badge */}
              {product.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    className="px-4 py-1.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-semibold rounded-full shadow-lg relative"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-primary-400 rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <span className="relative">Más Popular</span>
                  </motion.div>
                </div>
              )}

              {/* Card */}
              <div className={`relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border-2 ${
                product.popular ? 'border-primary-500 shadow-2xl shadow-primary-500/20' : 'border-gray-100 shadow-lg'
              } hover:shadow-xl transition-all duration-300 h-full flex flex-col`}>
                {/* Color Preview */}
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <motion.div
                      className="w-12 h-12 rounded-xl shadow-md border-2 border-white"
                      style={{ backgroundColor: product.colorHex }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <div>
                      <div className="text-sm text-gray-600">Color</div>
                      <div className="font-semibold text-gray-900">{product.color}</div>
                    </div>
                  </div>
                </div>

                {/* Product Name */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                    <span className="text-gray-600 ml-2">/kg</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button 
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    product.popular
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-lg hover:shadow-primary-500/50'
                      : 'bg-gray-900 text-white hover:bg-gray-800 hover:shadow-lg'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Comprar Ahora</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600">
            Todos los precios incluyen IVA. Envío gratuito en pedidos superiores a $100
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Products
