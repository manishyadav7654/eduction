import React, { useEffect, useState } from 'react'
import { FaGraduationCap } from "react-icons/fa6";
function Navbar() {
  const [sticky , setSticky]=useState()
useEffect(()=>{
window.addEventListener('scroll',()=>{
window.scrollY > 500 ? setSticky(true):setSticky(false)
})
  },[])
  return (
    <div className= {`fixed top-0 left-0 w-full h-[60px] flex justify-between items-center px-5 z-50 transition-all duration-300 ${
        sticky ? "bg-blue-600 shadow-lg" : "bg-transparent"
      }`} >
      <div className='ml-2 mt-4' >
        <FaGraduationCap className='text-4xl text-white' />
      </div>
      <div>
        <ul className='font-normal md:flex flex flex-row justify-between gap-10 justify-center items-center mt-2 mr-5'>
            <li  className='text-white'>Home</li>
            <li className='text-white'>Program</li>
            <li className='text-white'>About me</li>
            <li className='text-white'>Compus</li>
            <li className='text-white'>Testimonials</li>
            <li><button className='bg-amber-100 rounded-2xl w-[90px]'>Contect us</button></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
