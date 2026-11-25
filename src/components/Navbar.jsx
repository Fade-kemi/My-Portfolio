
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'

function Navbar({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const links = [
    ['Home', '#hero'],
    ['About', '#about'],
    ['Skills', '#skill'],
    ['Projects', '#project'],
    ['Contact', '#contact'],
  ]

  return (
    <nav className='relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-7 md:justify-center'>
      <a href='#hero' className='text-lg font-bold tracking-tight text-white md:hidden' aria-label='Aisha home'>
        A<span className='text-purple-400'>.</span>
      </a>
      <ul className='hidden items-center gap-8 rounded-full border border-purple-500 bg-black/40 px-7 py-2.5 text-white backdrop-blur-md md:flex'>
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className='transition-colors hover:text-purple-300'>{label}</a>
          </li>
        ))}
      </ul>
      <div className='flex items-center gap-2 md:absolute md:right-7'>
        <button
          type='button'
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition hover:border-purple-300 hover:text-purple-200'
        >
          {theme === 'dark' ? <Sun size={18} aria-hidden='true' /> : <Moon size={18} aria-hidden='true' />}
        </button>
        <button
          type='button'
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls='mobile-navigation'
          className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white md:hidden'
        >
          {isMenuOpen ? <X size={19} aria-hidden='true' /> : <Menu size={19} aria-hidden='true' />}
        </button>
      </div>
      {isMenuOpen && (
        <ul id='mobile-navigation' className='absolute left-4 right-4 top-[4.5rem] z-20 grid gap-1 rounded-2xl border border-white/15 bg-slate-950/95 p-3 text-white shadow-2xl backdrop-blur-md md:hidden'>
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className='block rounded-xl px-4 py-3 transition-colors hover:bg-white/10 hover:text-purple-300'
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
 
export default Navbar
