import React, { useEffect } from 'react'

function TrendingGames({gameList}) {
    useEffect(()=>{

    },[])
  return (
    <div className='mt-5 hidden md:block'>
        <h2 className='font-bold text-[30px]'>Trending Games</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
         lg:grid-cols-4 gap-6 mt-5'>
            {gameList.map((item,index)=>index<4&&(
                <div className='bg-[#76a8f75e] rounded-lg group
                hover:scale-110 transition-all relative duration-300 ease-out cursor-pointer'
                onClick={()=>getMovieDetails(item.id)}
                key={item.id}>
                    <img 
                        src={item.background_image}
                        width={1080} 
                        className='w-full h-[270px] rounded-t-lg object-cover'
                    />

                    <h2 className='p-2 text-[20px] font-bold'>{item.name}</h2>
                </div>
            ))}
        </div>
    </div>
  )
}

export default TrendingGames