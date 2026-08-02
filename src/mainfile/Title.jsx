import React from 'react'

function Title({title,Head}) {
  return (
    <div className='flex flex-col justify-center items-center mt-4'>
        <p >{title}</p>
      <h1 className='text-2xl text-black'>{Head}</h1>
    </div> 
  )
}

export default Title
