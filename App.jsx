import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Hosts from './components/Hosts'

const App = () => {
  return (
    <div className="font-sans bg-[#fff6f2]">
      <Navbar />
      <Hero />
      <Hosts />
      <Stats />
      <About />
    </div>
  )
}

export default App
