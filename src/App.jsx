import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import CircularEconomy from './components/CircularEconomy'
import Products from './components/Products'
import Stats from './components/Stats'
import Sustainability from './components/Sustainability'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <CircularEconomy />
      <Products />
      <Stats />
      <Sustainability />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
