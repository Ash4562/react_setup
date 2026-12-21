import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return <>
  <div className='flex bg-slate-300 h-16 justify-between px-5 items-center  '>

  <div> 
    <img className='h-14 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkVexxzbg3jvRGCioSPljjTfsjn7CWC45h3L40QZwXjQ&s=10"  alt="logo" />
  </div>
  <div className='flex gap-3'>
    <Link to='/About'>About </Link>
    <Link to='/Service'>Service </Link>
    <Link to='/Contactus'>Contactus </Link>
  </div>

  <div> 
    <button className='btn bg-red-500 px-8 rounded-2xl w-28 '>loggout</button>
  </div>
  </div>
  </>
}

export default Navbar
