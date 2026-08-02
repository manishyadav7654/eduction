import React from 'react'
import students5image from '../assets/students5image.webp'
import { FaPlayCircle } from "react-icons/fa";
function About() {
  return (
    <div className='flex flex-row'>
      <div className='relative group w-[400px] h-[400px]'>
<img className='object-cover rounded-4xl w-[400px] h-[400px]' src={students5image} alt="" />
<FaPlayCircle className="absolute top-1/2 left-1/2
  -translate-x-1/2 -translate-y-1/2
  text-black w-10 h-10
  group-hover:opacity-100  w-[40px] h-[40px]"/>
      </div>
      <div className='flex flex-col ml-4 w-[500px] h-[500px]'>
        <p className='text-blue-900/50'>ABOUT UNIVERSICY</p>
        <h1 className='text-3xl font-medium w-[250px]'>Nurturing Tomorrow's Leaders Today</h1>
         <span className='mt-4'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt, sapiente numquam nisi accusantium repudiandae beatae fuga? Eos eligendi odio
             ab! Itaque dicta quos accusamus fugiat, nemo obcaecati eos atque voluptate.</span>
             <span className='mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic laudantium harum autem repellat, iusto, nisi ipsam aut reiciendis amet odio temporibus deserunt possimus dolorem 
                beatae reprehenderit voluptas qui eos? Corrupti.</span>
                <span className='mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus vitae doloribus voluptatibus fugiat accusamus repellendus non, voluptates perspiciatis qui blanditiis illum eos 
                    aspernatur id vero fugit dolor odit recusandae.</span>

      </div>
    </div>
  )
}

export default About
