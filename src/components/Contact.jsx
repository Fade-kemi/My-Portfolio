import emailjs from "@emailjs/browser";
import { useRef, useState } from 'react'


function Contact() {
  const form = useRef();
  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_xxxxx';
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_xxxxx';
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'user_xxxxx';

  const sendEmail = (e) => {
    e.preventDefault();

    setIsSending(true);
    setStatus(null);

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
        console.log(result.text);
        setStatus('SUCCESS');
        form.current.reset();
      }, (error) => {
        console.log(error.text || error);
        setStatus('ERROR');
      })
      .finally(() => setIsSending(false));
  };

  return (
    <div id='contact' className='py-16 px-4 md:px-10'>
      <div className='max-w-6xl mx-auto'>
        <h1 className='text-4xl font-semibold text-center mb-6'>Contact <span className='text-purple-500'>Me</span></h1>
        <p className='mx-auto text-center text-gray-400 mt-2 max-w-2xl'>Have a project in mind or want to discuss an opportunity? Feel free to reach out by filling out the form below.</p>

        <div className='mt-12 grid gap-10 grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]'>
          <div className='theme-surface rounded-[2rem] border p-8 shadow-2xl'>
            <h3 className='text-2xl font-semibold mb-6'>Send me a message</h3>

            <form ref={form} onSubmit={sendEmail} className='space-y-5'>
              <div>
                <label htmlFor='name' className='theme-muted mb-2 block text-sm font-medium'>Full Name</label>
                <input id='name' type='text' name='name' required autoComplete='name' placeholder='Your name' className='theme-input w-full rounded-2xl border px-4 py-3 outline-none focus:border-purple-500' />
              </div>
              <div>
                <label htmlFor='email' className='theme-muted mb-2 block text-sm font-medium'>Email Address</label>
                <input id='email' type='email' name='email' required autoComplete='email' placeholder='example@email.com' className='theme-input w-full rounded-2xl border px-4 py-3 outline-none focus:border-purple-500' />
              </div>
              <div>
                <label htmlFor='subject' className='theme-muted mb-2 block text-sm font-medium'>Subject</label>
                <input id='subject' type='text' name='subject' required placeholder='Project enquiry' className='theme-input w-full rounded-2xl border px-4 py-3 outline-none focus:border-purple-500' />
              </div>
              <div>
                <label htmlFor='message' className='theme-muted mb-2 block text-sm font-medium'>Message</label>
                <textarea id='message' name='message' rows={6} required placeholder='Write your message...' className='theme-input w-full rounded-2xl border px-4 py-3 outline-none focus:border-purple-500' />
              </div>
              {status === 'SUCCESS' && <p className='text-green-400'>Message sent — thank you!</p>}
              {status === 'ERROR' && <p className='text-red-400'>Send failed — please try again later.</p>}
              <button type='submit' disabled={isSending} className='w-full rounded-2xl bg-purple-600 px-6 py-4 text-white font-semibold transition disabled:opacity-50'>{isSending ? 'Sending...' : 'Send Message'}</button>
            </form>
          </div>

          <div className='theme-surface theme-muted rounded-[2rem] border p-8 shadow-2xl'>
            <h3 className='text-2xl font-semibold mb-6'>Get in touch</h3>
            <p className='mb-6 leading-relaxed'>I’m available for freelance projects and full-time roles. Let’s build something great together.</p>
            <div className='space-y-5'>
              <div>
                <p className='theme-text font-semibold'>Email</p>
                <a className='text-purple-500 underline-offset-4 hover:underline' href='mailto:desolazeez03@gmail.com'>desolazeez03@gmail.com</a>
              </div>
              <div>
                <p className='theme-text font-semibold'>Phone</p>
                <a className='text-purple-500 underline-offset-4 hover:underline' href='tel:+2348134650402'>+234 813-465-0402</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
