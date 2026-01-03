import React, { useRef } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'

function TrendingGames({gameList}) {
    const elementRef=useRef();
    const sliderRight=(element)=>{
        element.scrollLeft+=800
    }
    const sliderLeft=(element)=>{
        element.scrollLeft-=800
    }

  return (
    <div className='relative mt-5 hidden md:block'>
        <h2 className='font-bold text-[30px]'>Trending Games</h2>

        <div>
            <HiChevronLeft className='hidden md:block text-[50px] absolute z-10 mt-[200px] cursor-pointer'
            onClick={()=>sliderLeft(elementRef.current)}/>
            <HiChevronRight className='hidden md:block text-[50px] absolute z-10 mt-[200px] right-0 cursor-pointer'
            onClick={()=>sliderRight(elementRef.current)}/>
        </div>

        <div className='overflow-x-auto overflow-y-hidden no-scrollbar 
         mx-auto scroll-smooth' ref={elementRef}>

            <div className='flex gap-6 mt-5 py-7 px-5 '>
                {gameList.map((item,index)=>index<10&&(
                    <div className='relative min-w-[200px] rounded-lg group
                    hover:scale-110 transition-transform duration-300 ease-out cursor-pointer'
                    onClick={()=>getMovieDetails(item.id)}
                    key={item.id}>

                        <div className='absolute inset-0 rounded-lg
                        group-hover:outline outline-offset-4 outline-stone-100/80
                        transition-all duration-100 ease-in-out'/>
                        
                        <img 
                            src={item.background_image}
                            width={1080} 
                            className='w-full h-[270px] rounded-lg object-cover block'
                        />
                        <h2 className='p-2 text-[20px] font-bold'>{item.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default TrendingGames