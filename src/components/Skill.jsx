
import React from 'react'

function Skill() {


  const skills = [
    { title: "Frontend",
      technologies: ['Html', 'Css','Javascript', 'React', 'TailwindCSS']
     },
     {
      title: "UI/UX",
      technologies: ['Figma', 'Canva', 'Dribble']
     },
     {
      title: 'Development tools',
      technologies: ['Terminal', 'VsCode', 'Git', 'Github','Chrome devtools']
     }
  ]


  return (
    <div id='skill' className=' h-screen py-10 mb-10 m-20 '>
      <div className=''>
        <div >
        <h1 className='text-7xl font-semibold text-center mb-8 text-purple-600' >Skill</h1>
        </div>

        {/* Skills  */}
       <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-4'>
  {skills.map((skill, index) => (
    <div
      key={index}
      className='bg-purple-700 text-white rounded-2xl p-6'
    >
      <h2 className='text-xl font-bold text-center mb-4'>
        {skill.title}
      </h2>

      <div className='flex flex-col gap-2'>
        {skill.technologies.map((tech, i) => (
          <span
            key={i}
            className='bg-white text-purple-600 rounded-lg px-3 py-1 text-center font-semibold text-xl'
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  ))}
</div>
       

      </div>
    </div>
  )
}

export default Skill
