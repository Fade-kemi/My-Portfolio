

function Navbar() {
  return (
   <nav className='w-full px-3 py-4 flex flex-wrap items-center justify-between gap-4'>
      <div>
        <h1 className="font-bold text-2xl sm:text-3xl"><span className="font-bold text-4xl sm:text-5xl">Ade</span>sola</h1>
      </div>
      <ul className='flex flex-wrap justify-center gap-3 text-sm sm:text-base'>
          <a href='#hero' className="hover:text-purple-800 cursor-pointer">Home</a>
          <a href='#about' className="hover:text-purple-800 cursor-pointer">About</a>
          <a href='#skill' className="hover:text-purple-800 cursor-pointer">Skill</a>
          <a href='#project' className="hover:text-purple-800 cursor-pointer">Project</a>
          <a href='#contact' className="hover:text-purple-800 cursor-pointer">Contact</a>
        </ul>
      </nav>
  )
}
 
export default Navbar
