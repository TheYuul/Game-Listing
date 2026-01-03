import React, { useEffect, useState } from 'react'
import GlobalAPI from '../services/GlobalAPI'

function GenreList({genreId,selectedGenreName}) {

    const [genreList,setGenreList]=useState([])
    const [activeIndex,setActiveIndex]=useState(0)

    useEffect(()=>{
        getGenreList();
    },[])
    
    const getGenreList=()=>{
        GlobalAPI.getGenreList.then((resp)=>{
            setGenreList(resp.data.results)
        })
    }

  return (
    <div>
        <h2 className='text-[30px] font-bold'>Genres</h2>
        {genreList.map((item,index)=>(
            <div 
            onClick={()=>{setActiveIndex(index);genreId(item.id);
                selectedGenreName(item.name)}}
            className={`flex gap-2 item-center cursor-pointer
            p-3 rounded-lg mr-10 group
            ${activeIndex==index?"bg-gray-300":null}`}>
                <img src={item.image_background} 
                className={`w-[40px] h-[40px] 
                object-cover rounded-lg group-hover:scale-110 transition
                ease-out duration-200 ${activeIndex==index?"scale-110":null}`}/>
                <h3 className={`text-[18px] mt-2 group-hover:font-bold 
                transition-all ease-out duration-200 
                ${activeIndex==index?"font-bold text-black":null}`}>{item.name}</h3>
            </div>
        ))}
    </div>
  )
}

export default GenreList