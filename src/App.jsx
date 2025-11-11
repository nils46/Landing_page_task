import React from 'react'
import { Facebook, Instagram, Twitter } from 'lucide-react'
function app() {
  return <>
    <div className='h-screen w-full justify-center items-center bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy41Ulntff8A_a3uVZuzzJFxdJYW8l4SSXVg&s)] '>

      <div>
        <nav className=' p-4 flex justify-between  '>
          <h1 className='text-4xl font-bold text-amber-600'>PraRoz</h1>
          <div className='flex justify-around items-center '>
          <ul className='flex space-x-4  ml-auto w-[70vw] justify-around'>
            <li className='font-bold'>Home</li>
            <li className='font-bold' >About</li>
            <li className='font-bold' >Service</li>
            <li className='font-bold' >Design</li>
            <li className='font-bold'>Contact</li>
          </ul>
            <div className='flex '>
              <input type="text" placeholder='Type Search...' className='border ml-3.5 p-1 rounded text-amber-600 ' /> <div className='bg-amber-600 rounded-r-xl'><button className='bg-amber-600 w-05 rounded-2xl  '>Search</button></div></div>
          </div>
      </nav>
      </div>
      <div className='flex' >
        <div className='h-[90vh] pr-20'>
          <h2 className='pt-30 pl-10 text-5xl text-gray-950 font-bold'>Web Design &</h2>
          <h1 className=' pl-10 text-6xl text-amber-600 font-bold'>Development</h1>
          <h2 className=' pl-10 text-5xl text-gray-950 font-bold'>Course</h2>
          <p className=' pl-10 text-1xl text-gray-950 font-bold'>Web Design is a specialisation of the design stream. They also use HTML , CSS,WYSIWYG editing software,mark up validation etc.,
            to create design elements
          </p>
          
          <div><button className='bg-amber-600 ml-10 text-black m-7 w-50 h-10 hover:bg-sky-700 rounded-3xl'> Join us</button></div>
        </div>
        <div className='border-amber-800 w-full '>
          <form className='ml-70 mt-30 border h-100 w-70 bg-black flex-col rounded-xl'>
            <div><button className='bg-amber-50 text-amber-600 m-7 w-50 h-10 rounded-2xl hover:bg-sky-700'> Login Here</button></div>
            
            <label htmlFor="email"></label>
            <input type="email" id='email' placeholder='Enter Email Here' className='text-amber-50 border-b ml-7' />
            <input type="password" id='pass' placeholder='Enter password Here' className='text-amber-50 border-b ml-7 mt-6' />
            <div><button className='bg-amber-600 text-black m-7 mb-1.5 w-50 h-10 rounded-2xl hover:bg-sky-700 '> Login Here</button></div>
            <div>
              <h4 className='text-amber-100 ml-13'>Dont have account?</h4>
              <div className='flex'>
                <h4 className='text-amber-600 ml-20'>Sign up</h4>
                <h4 className='text-amber-100 ml-2' >here</h4>
                
              </div>
              <h4 className='text-amber-100 ml-22' >Log in with</h4>
            </div>
            <div className='flex justify-center mt-1.5 '>
            <Instagram className="" color="#ffffff" />
              <Facebook className="ml-5" color="#ffffff" />
              <Twitter className="ml-5" color="#ffffff" />
              <Facebook className="ml-5" color="#ffffff" />
            <Instagram className="ml-5 " color="#ffffff" />
            </div>
          </form>
        </div>
      </div>
      
    </div></>
}

export default app