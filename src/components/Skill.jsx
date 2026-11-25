import { Palette, Layers, Wrench } from 'lucide-react'


function Skill() {
  const skills = [
    {
      title: 'Frontend',
      icon: Palette,
      iconcolor: 'text-blue-400',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'TailwindCSS']
    },
    {
      title: 'UI/UX',
      icon: Layers,
      iconcolor: 'text-pink-400',
      technologies: ['Figma', 'Canva', 'Dribbble']
    },
    {
      title: 'Development Tools',
      icon: Wrench,
      iconcolor: 'text-green-400',
      technologies: ['Terminal', 'VS Code', 'Git', 'GitHub', 'Chrome DevTools']
    }
  ]

  return (
    <section id='skill' className='flex min-h-screen items-center px-3 py-10'>
      <div className='mx-auto w-full max-w-6xl'>
        <h1 className='text-5xl sm:text-6xl font-semibold text-center mb-8 text-purple-600'>Skills</h1>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3'>
          {skills.map((skill, index) => {
            const Icon = skill.icon

            return (
              <div key={index} className='theme-surface rounded-[2rem] border p-8 shadow-xl backdrop-blur-sm'>
                <div className='flex items-center justify-center gap-3 mb-5'>
                  <Icon className={skill.iconcolor} size={24} aria-hidden='true' />
                  <h2 className='text-2xl font-semibold'>{skill.title}</h2>
                </div>
                <div className='grid grid-cols-2 gap-3'>
                  {skill.technologies.map((tech, i) => (
                    <span 
                    key={i} 
                    className='bg-[#151519] border border-[#24242b] rounded-full text-[#e2e2e8] px-2 py-2 text-sm font-medium text-center cursor-default transition-all duration-200 hover:bg-[#1f1719] hover:border-purple-500 hover:text-white hover:shadow-[0_0_15px_rgba(239, 68, 68, 0.25)]'>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skill
