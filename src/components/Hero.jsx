
import React from 'react'
import Image from '../assets/hero.png'

function Hero() {
  return (
    <section id='hero' className='my-10' >
     <div className=' relative'>
      <div className='relative  bg-cover bg-center h-screen'>
    <img src={Image} alt=""  className='absolute transform translate-x-1/2 translate-y-15 ml-35'/>
      </div>
      <div className='absolute top-1/4'>
        <h1 ><span className='font-bold text-7xl block'>Hello! There</span><span className='font-bold text-5xl'>i'm <span className='text-purple-600'>Aisha</span></span></h1>
      <h3 className='font-bold text-3xl'>A frontend Developer</h3>

      </div>
      

     </div>
    </section>
  )
}

export default Hero
