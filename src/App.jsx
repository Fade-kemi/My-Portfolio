import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skill from './components/Skill'
import Project from './components/Project'
import Contact from './components/Contact'
import Navbar from './components/Navbar'


function App() {
  return (
    <div className='flex flex-col min-h-screen w-full px-4 max-w-7xl mx-auto'>
      <Navbar/>
      <Hero/>
      <About/>
      <Skill/>
      <Project/>
      <Contact/>
    </div>
  )
}

export default App
