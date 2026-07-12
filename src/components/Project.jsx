
import React from 'react'
import velaauraimg from '../assets/projectone.png'
import portfolioimg from '../assets/Screenshot 2026-07-12 190134.png'

function Project() {
  const projects = [
    {
      id: 1,
      title: 'VelaAura Store',
      subtitle: 'Modesty. Made Modern.',
      desc: 'A responsive landing design for a modest fashion brand, featuring clean typography and polished visuals.',
      img: velaauraimg,
      live: '#',
      source: '#'
    },
    {
      id: 2,
      title: 'Portfolio Site',
      subtitle: 'Personal brand website',
      desc: 'A modern portfolio built with React and Tailwind, optimized for content clarity and mobile-first presentation.',
      img: portfolioimg,
      live: '#',
      source: '#'
    },
  ]

  return (
    <section id='project' className='py-12 px-4 md:px-0'>
      <div className='max-w-6xl mx-auto'>
        <div className='mb-12 text-center'>
          <p className='text-sm uppercase tracking-[0.4em] text-purple-400 mb-3'>Featured Work</p>
          <h1 className='text-4xl sm:text-5xl font-semibold text-white'>Projects</h1>
        </div>

        <div className='grid gap-8 grid-cols-1 lg:grid-cols-2'>
          {projects.map((p) => (
            <article key={p.id} className='group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl transition hover:-translate-y-1 hover:border-purple-400/30'>
              <div className='relative overflow-hidden'>
                <img src={p.img} alt={p.title} className='h-56 w-full object-cover transition duration-500 group-hover:scale-105' />
                <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-6 py-4'>
                  <p className='text-xs uppercase tracking-[0.35em] text-purple-300'>Project</p>
                  <h2 className='text-xl font-semibold text-white'>{p.title}</h2>
                </div>
              </div>
              <div className='space-y-4 p-6 sm:p-8'>
                <p className='text-purple-400 font-medium'>{p.subtitle}</p>
                <p className='text-gray-300 leading-relaxed text-sm sm:text-base'>{p.desc}</p>
                <div className='flex flex-wrap gap-3'>
                  <a href={p.live} className='rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500'>View Live</a>
                  <a href={p.source} className='rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-purple-500 hover:text-white'>Source</a>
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
