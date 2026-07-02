
import AboutImage from '../assets/Darkabout.png'

function About() {
  return (
    <section id='about' className='py-7 mb-10'>
      <div className=' h-full w-full flex justify-between items-center mx-auto gap-2 px-3'>
        <div className='w-350 h-150'>
            <img src={AboutImage} alt="" className=' transform  opacity-45 rounded-xl h-full w-full object-cover ' />
        </div>
        <div className=' flex flex-col justify-center items-center mx-auto p-3'>
          <h1 className='text-7xl text-purple-600 font-semibold mb-7'>About Me</h1>
          <p className='text-xl text-center leading-normal w-160 text-gray-300'>A beginner tech enthusiast passionate about learning and growing in the world of technology. <br /> I am currently building my skills in web development and enjoy creating simple projects that improve my understanding of coding and problem-solving. I am eager to learn, take on new challenges, and develop solutions that make a positive impact.</p>
          <button className=' bg-purple-600 rounded-md p-2 mt-10 shadow-purple-400'>
            <a href="/My Resume.docx" download={`/My Resume.docx`}>Download Resume</a>
          </button>
        </div>
      </div>
    </section>
  )
}

export default About
