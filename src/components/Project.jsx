
import velaauraimg from '../assets/projectone.png'
import moviefinderimg from '../assets/movie-finder.png'

function Project() {
  const projects = [
    {
      id: 1,
      title: 'VelaAura Store',
      subtitle: 'Modesty. Made Modern.',
      desc: 'A responsive landing design for a modest fashion brand, featuring clean typography and polished visuals.',
      img: velaauraimg,
      live: 'https://vela-aura.vercel.app',
      source: 'https://github.com/Fade-kemi/E-commerce'
    },
    {
      id: 2,
      title: 'Movie Finder',
      subtitle: 'Discover your next watch.',
      desc: 'A responsive movie discovery web app built with React and Tailwind CSS, featuring real-time search, ratings, and clean media layouts.',
      img: moviefinderimg,
      live: 'https://movie-finder-one-rho.vercel.app',
      source: 'https://github.com/Fade-kemi/movie-finder'
    },
  ]

  return (
    <section id='project' className='py-12  mt-10 px-4 md:px-0'>
      <div className='max-w-6xl mx-auto'>
        <div className='mb-12 text-center'>
          <p className='text-sm uppercase tracking-[0.4em] text-purple-400 mb-3'>Featured Work</p>
          <h1 className='theme-text text-4xl font-semibold sm:text-5xl'>Projects</h1>
        </div>

        <div className='grid gap-8 grid-cols-1 lg:grid-cols-2'>
          {projects.map((p) => (
            <article key={p.id} className='theme-surface group overflow-hidden rounded-[2rem] border shadow-2xl transition hover:-translate-y-1 hover:border-purple-400/50'>
              <a href={p.live} target='_blank' rel='noopener noreferrer' aria-label={`Visit ${p.title}`}>
                <div className='relative overflow-hidden'>
                  <img src={p.img} alt={p.title} className='h-56 w-full object-cover transition duration-500 group-hover:scale-105' />
                  <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-6 py-4'>
                    <p className='text-xs uppercase tracking-[0.35em] text-purple-300'>Project</p>
                    <h2 className='text-xl font-semibold text-white'>{p.title}</h2>
                  </div>
                </div>
              </a>
              <div className='space-y-4 p-6 sm:p-8'>
                <p className='text-purple-400 font-medium'>{p.subtitle}</p>
                <p className='theme-muted text-sm leading-relaxed sm:text-base'>{p.desc}</p>
                <div className='flex flex-wrap gap-3'>
                  <a
                   href={p.live}
                   target='_blank'
                   rel='noopener noreferrer'
                   className='rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500'>
                    View Live
                    </a> 
                    <a
                     href={p.source}
                     target='_blank'
                     rel='noopener noreferrer'
                     className='rounded-full border border-purple-400/50 px-5 py-3 text-sm font-semibold text-purple-400 transition hover:bg-purple-400/10'>
                      Source Code
                    </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Project
