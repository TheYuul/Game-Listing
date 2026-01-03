import React, { useEffect } from 'react'
import GlobalAPI from '../services/GlobalAPI'

function GamesByGenresId({gameList,selectedGenreName}) {
    useEffect(()=>{

    },[])

    const getMovieDetails=(id)=>{
        GlobalAPI.getMovieDetails(id).then(resp=>{

        })
    }

  return (
    <div>
        <h2 className='font-bold text-[30px] mt-5'>{selectedGenreName} Games</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
        gap-6 mt-5'>
            {gameList.map((item)=>(
                <div className='bg-[#76a8f75e] p-3 rounded-lg pb-10 h-full
                hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'
                onClick={()=>getMovieDetails(item.id)}
                key={item.id}>
                    <img src={item.background_image} className='w-full h-[80%]
                    rounded-xl object-cover'/>
                    <div>
                    <h2 className='text-[20px] font-bold'>
                    {item.name}<span className='p-1 rounded-sm ml-2 text-[10px] 
                    bg-green-100 text-green-700 font-medium'>{item.metacritic}</span></h2>
                    <h2 className='text-gray-400'>
                        ⭐{item.rating}       🗨️{item.reviews_count}
                           🔥{item.suggestions_count}</h2>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default GamesByGenresId