
import React from 'react'
import Image from '../assets/hero.png' 

function Hero() {
  return (
    <section id='hero' className='my-10'>
      <div className='grid gap-10 items-center grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]'>
        <div className='space-y-6'>
          <div className='inline-flex flex-wrap items-center gap-3 rounded-full border border-purple-500 px-4 py-2 text-[10px] uppercase tracking-[0.38em] text-purple-300 sm:text-sm'>
            Hello, I am Aisha
          </div>
          <div>
            <h1 className='text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight'>Modern web experiences with <span className='text-purple-500'>clarity</span> and style.</h1>
            <p className='mt-5 max-w-xl text-gray-300 text-base sm:text-lg'>I build responsive, polished interfaces using React, Tailwind, and modern front-end tools to help brands stand out online.</p>
          </div>
          <div className='flex flex-wrap gap-4'>
            <a href='#project' className='rounded-full bg-purple-600 px-6 py-3 text-sm font-medium text-white shadow-xl hover:bg-purple-500 transition'>View Projects</a>
            <a href='#contact' className='rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/90 hover:text-white transition'>Contact Me</a>
          </div>
        </div>

        <div className='flex justify-center'>
          <img src={Image} alt='Aisha hero' className='w-full max-w-md rounded-[2rem] shadow-2xl object-cover' />
        </div>
      </div>
    </section>
  )
}

export default Hero