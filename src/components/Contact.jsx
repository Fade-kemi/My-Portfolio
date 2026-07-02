
import React from 'react'


function Contact() {
  return (
    <div id='contact' className=' h-screen  m-10 p-10'>
     <div>
      <h1 className='text-4xl font-semibold text-center mb-8'>Contact <span className='text-purple-500'>Me</span></h1>
      
        <p className='mx-auto text-gray-400 mt-4 max-w-2xl'>
          Have a project in mind or want to discuss an oppryunity? Fee free to reach out by filling out the form below.
        </p>
    
      <div>
        <div className='grid grig-cols-2 gap-10 '>
          <div className='rounded-2xl p-8 shadow-1g'>
            <h3 className='text-2xl font-semibold mb-6'>Send me a Message</h3>

            <form action="" className='space-y-5 ' >
              <div className='inline-block mr-5'>
                <label htmlFor="name" className='mb-2 inline'> Full Name</label>
                <input type="text" 
                name='name'
                placeholder='Your name'
                className='w-full rounded-md border border-slate-400  px-4 py-3 outline-none'
                />
              </div>
              <div className='inline-block'>
                <label htmlFor="" className='inline mb-2 '>E-mail Address</label>
                <input type="email" 
                className=' w-full rounded-md border border-slate-400 px-4 py-3 outline-none'
                placeholder='example@email.com'
                />
              </div>
              <div>
                <label htmlFor="subject" className=' block mb-2 '>Subject</label>
                <input type="text" 
                placeholder='project enquiry'
                className='w-[50%] rounded-md border border-slate-400 px-4 py-3 outline-none'
                />
              </div>
              <div>
                <label htmlFor="message" className='block mb-2'>Message</label>
                <textarea name="message" id=""
                rows={6}
                placeholder='Write your message....'
                className='w-[50%] rounded-md border border-slate-400 p-3 outline-none '
                ></textarea>
              </div>
              <button
              className='w-[50%] bg-purple-600 hover:bg-purple-500 rounded-md font-semibold py-4 '
              >Send Message</button>
            </form>
          </div>
        </div>
      </div>
     </div>
    </div>
  )
}

export default Contact
