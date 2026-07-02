

function Navbar() {
  return (
   <nav className='h-23 w-full px-3 flex items-center justify-between'>
      <div>
        <h1 className="font-bold text-2xl"><span className="font-bold text-4xl">Ade</span>sola</h1>
      </div>
      <ul className='flex flex-row gap-5'>
          <a href='#hero' className="text-xl hover:text-purple-800 cursor-pointer"  >Home</a>
          <a href='#about' className="text-xl hover:text-purple-800 cursor-pointer "  >About</a>
          <a href='#skill' className="text-xl hover:text-purple-800 cursor-pointer"  >Skill</a>
          <a href='#project' className="text-xl hover:text-purple-800 cursor-pointer " >Project</a>
          <a href='#contact' className="text-xl hover:text-purple-800 cursor-pointer "  >Contact</a>
          
        </ul>
      </nav>
  )
}
 
export default Navbar
