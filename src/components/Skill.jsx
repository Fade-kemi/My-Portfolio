
import React from 'react'

function Skill() {
  const skills = [
    {
      title: 'Frontend',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'TailwindCSS']
    },
    {
      title: 'UI/UX',
      technologies: ['Figma', 'Canva', 'Dribbble']
    },
    {
      title: 'Development Tools',
      technologies: ['Terminal', 'VS Code', 'Git', 'GitHub', 'Chrome DevTools']
    }
  ]

  return (
    <section id='skill' className='py-10 mb-10 px-3'>
      <div className='max-w-6xl mx-auto'>
        <h1 className='text-5xl sm:text-6xl font-semibold text-center mb-8 text-purple-600'>Skills</h1>

        <div className='grid gap-6 md:grid-cols-3'>
          {skills.map((skill, index) => (
            <div key={index} className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-sm'>
              <h2 className='text-2xl font-semibold text-center mb-5'>{skill.title}</h2>
              <div className='grid gap-3'>
                {skill.technologies.map((tech, i) => (
                  <span key={i} className='inline-flex justify-center rounded-full border border-purple-600/20 bg-purple-600/10 px-4 py-2 text-center text-sm font-medium text-purple-100'>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skill
