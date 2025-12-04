"use client";
import { useEffect, useState } from 'react';
import About from './components/About';
import Benefits from './components/Benefits';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Hero from './components/Hero';
import InteractiveMap from './components/InteractiveMap';
import IntroAnimation from './components/IntroAnimation';
import Testimonials from './components/Testimonials';
import VisionMissionValues from './components/VisionMissionValues';


function App() {
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 min-h-screen">
      {showIntro && <IntroAnimation />}
      
      <div className={showIntro ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}>
        <Hero />
        <About />
        <VisionMissionValues />

        <InteractiveMap />
        <Testimonials />
        <Benefits />
        <CTA />
        <Footer />
      </div>
    </div>
  )
}

export default App
