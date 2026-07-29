
import AboutImage from '../assets/Darkabout.png'

function About() {
  return (
    <section id='about' className='py-10 mb-10'>
      <div className='grid gap-10 items-center grid-cols-1 lg:grid-cols-2'>
        <div className='rounded-[2rem] overflow-hidden shadow-2xl'>
          <img src={AboutImage} alt='About Aisha' className='w-full object-cover h-full min-h-[320px]' />
        </div>

        <div className='flex flex-col justify-center gap-6 px-3'>
          <h1 className='text-4xl sm:text-5xl font-bold text-purple-600'>About Me</h1>
          <p className='text-base sm:text-lg text-gray-300 leading-relaxed'>A beginner tech enthusiast passionate about learning and growing in the world of technology. I am currently building my skills in web development and enjoy creating simple projects that improve my understanding of coding and problem-solving. I am eager to learn, take on new challenges, and develop solutions that make a positive impact.</p>
          <a href='/My Resume.docx' download className='inline-flex w-max rounded-full bg-purple-600 px-6 py-3 text-white shadow-lg hover:bg-purple-500 transition'>Download Resume</a>
        </div>
      </div>
    </section>
  )
}

export default About

