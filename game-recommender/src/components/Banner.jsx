import React, { } from 'react'

function Banner({gameBanner}) {


  return (
    <div className='relative hidden md:block rounded-xl group'>
      <div className='absolute inset-0 rounded-xl outline opacity-0
      group-hover:opacity-90
      group-hover:animate-pulse'/>

      <div className='absolute bottom-0 p-5 bg-gradient-to-t from-slate-900 to-transparent 
      w-full pb-10 rounded-xl'>
          <h2 className='text-[24px] text-white font-bold'>{gameBanner.name}</h2>
          <button className='bg-blue-700 text-white px-2 p-1'>Get Now</button>
      </div>
      <img src={gameBanner.background_image} 
      className='h-[170px] md:h-[320px] w-full object-cover 
      rounded-xl object-left-top'/>
    </div>
  )
}

export default Banner