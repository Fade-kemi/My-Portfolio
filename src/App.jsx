import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skill from './components/Skill'
import Project from './components/Project'
import Contact from './components/Contact'

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem('portfolio-theme')
  return savedTheme === 'light' ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  function toggleTheme() {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
      window.localStorage.setItem('portfolio-theme', nextTheme)
      return nextTheme
    })
  }

  return (
    <div data-theme={theme} className='theme-root min-h-screen scroll-smooth'>
      <Hero theme={theme} onToggleTheme={toggleTheme} />
      <main className='mx-auto w-full max-w-7xl px-4'>
        <About />
        <Skill />
        <Project />
        <Contact />
      </main>
    </div>
  )
}

export default App
