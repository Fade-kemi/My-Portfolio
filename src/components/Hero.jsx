
import Navbar from './Navbar'

function Hero({ theme, onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <section
      id='hero'
      className={`hero-section relative flex w-full flex-col justify-between overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#09090D] text-white' : 'bg-[#F8FAFC] text-slate-900'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle at 74% 48%, rgba(168, 85, 247, 0.22), transparent 45%), linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)'
            : 'radial-gradient(circle at 74% 48%, rgba(168, 85, 247, 0.16), transparent 48%), linear-gradient(to right, rgba(15, 23, 42, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.05) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 36px 36px, 36px 36px',
        }}
      />
      <div className='hero-content relative z-10'>
        <Navbar theme={theme} onToggleTheme={onToggleTheme} />
        <div className='mx-auto flex w-full max-w-7xl flex-1 items-center px-7 py-16'>
          <div className='max-w-xl space-y-5'>
            <p className='text-sm font-semibold tracking-wide sm:text-base'>
              <span className='text-purple-500'>Frontend </span>
              <span className={isDark ? 'text-zinc-200' : 'text-slate-600'}>Developer</span>
            </p>

            <h1 className='text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl'>
              Hi,
              <span className='block'>
                I&apos;m <span className='text-purple-500'>Aisha</span>
              </span>
            </h1>

            <p className={`max-w-md text-sm leading-relaxed sm:text-base ${isDark ? 'text-zinc-200' : 'text-slate-600'}`}>
              Responsive interfaces. Clean architecture. Building modern, fast web experiences for every screen.
            </p>

            <div className='flex flex-wrap gap-4'>
              <a
                href='#project'
                className='rounded-full bg-purple-600 px-6 py-3 text-sm font-medium text-white shadow-xl transition hover:bg-purple-500'
              >
                View Project
              </a>
              <a
                href='#contact'
                className={`rounded-full border px-6 py-3 text-sm font-medium transition ${
                  isDark
                    ? 'border-white/20 text-white/90 hover:text-white'
                    : 'border-slate-900/20 text-slate-800 hover:border-purple-500 hover:text-purple-700'
                }`}
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero