
import AboutImage from '../assets/Darkabout.png'

function About() {
  return (
    <section id='about' className='py-10 mb-10'>
      <div className='grid gap-10 items-center grid-cols-1 lg:grid-cols-2'>
        <div className='rounded-[2rem] overflow-hidden shadow-2xl'>
          <img
            src={AboutImage}
            alt='About Aisha'
            className='w-full object-cover h-full min-h-[320px]'
          />
        </div>

        <div className='flex flex-col justify-center gap-6 px-3'>
          <h1 className='text-4xl sm:text-5xl font-bold text-purple-600'>About Me</h1>
          <div className='theme-muted space-y-5 text-lg leading-relaxed'>
            <p className='text-base leading-relaxed sm:text-lg'>
              I’m a Frontend Engineer and UI-focused builder based in Lagos, Nigeria.
              I build responsive, fast web applications that turn clean design into
              intuitive user experiences — from modern e-commerce storefronts to
              API-driven discovery platforms.
            </p>
            <p>
              A Technology Education graduate from the University of Lagos, I
              specialize in React, JavaScript (ES6+), Tailwind CSS, and Vite. I
              focus on component-based architecture and mobile-first performance
              to make web interfaces smooth and accessible on every screen.
            </p>
          </div>
          <p className='theme-muted text-base leading-relaxed sm:text-lg'>
            I’m currently open to new opportunities and collaborations.
          </p>
          <a
            href='/Resume.pdf'
            download
            className='inline-flex w-max rounded-full bg-purple-600 px-6 py-3 text-white shadow-lg hover:bg-purple-500 transition'>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}

export default About


