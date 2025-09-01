import React from "react"
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-sans">
      <Hero />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  )
}
