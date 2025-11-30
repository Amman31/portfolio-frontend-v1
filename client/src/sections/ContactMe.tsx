import { FormEvent, useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './ContactMe.css'
import 'aos/dist/aos.css'

const ContactMe = () => {
   const [projectTitle, setProjectTitle] = useState('');
   const [githubLink, setGithubLink] = useState('');
   const [description, setDescription] = useState('');
   const form = useRef<HTMLFormElement | null>(null);

   const contactSubmitHandler = async (e: FormEvent) => {
      e.preventDefault();
      try {
         if (form.current) {
            await emailjs.sendForm('service_vsly2y3', 'template_7hfsibb', form.current, 'EOrlWFcKAOtwild_T')
         }
         alert('The email has been successfully sent.')
         setProjectTitle('');
         setGithubLink('');
         setDescription('');
      }
      catch (err) {
         alert('Unable to send email.')
      }
   }

   return (
      <div className='contact-root' id='contact'>
         <div className='contact-section'>
            <div style={{ marginBottom: '80px' }}>
               <div className='cube-root'>
                  <div className='cube' >
                     <div className="top"></div>
                     <div className="bottom"></div>
                     <div className="left"></div>
                     <div className="right"></div>
                     <div className="front"></div>
                     <div className="back"></div>
                  </div>
                  <div className='shadow'></div>
               </div>
               <div className='cube-root'>
                  <div className='cube' >
                     <div className="top"></div>
                     <div className="bottom"></div>
                     <div className="left"></div>
                     <div className="right"></div>
                     <div className="front"></div>
                     <div className="back"></div>
                  </div>
               </div>
            </div>
            <form ref={form} style={{ width: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }} onSubmit={(e) => contactSubmitHandler(e)}>
               <h1 className='contactHeader'>Contact</h1>
               <div className="inputBoxContact">
                  <input name="user_name" type="text" id='projectTitle' value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} required />
                  <span>Name</span>
                  <i></i>
               </div>
               <div className="inputBoxContact">
                  <input name="user_email" type="email" value={githubLink} onChange={(e) => setGithubLink(e.target.value)} required />
                  <span>Email</span>
                  <i></i>
               </div>
               <div className="inputBoxContact">
                  <textarea name="message" cols={30} rows={10} value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                  <span className='textareaSpan'>Message</span>
               </div>
               <input type="submit" className='submitBtnContact' value="SUBMIT" />
            </form>
         </div>
         <div className='footer'>
            <p className='footer-text'>&copy;2024 Mohammad Amman</p>
         </div>
      </div>
   )
}

export default ContactMe