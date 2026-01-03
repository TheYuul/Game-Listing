import React, { useEffect, useState } from 'react'
import GenreList from '../components/GenreList'
import GlobalAPI from '../services/GlobalAPI'
import Banner from '../components/Banner';
import TrendingGames from '../components/TrendingGames';
import GamesByGenresId from '../components/GamesByGenresId';
import { HiMenu } from 'react-icons/hi';
import Survey from '../components/Survey';

function Home() {
  const [toggle,setToggle]=useState(true);
  const [allGameList,setAllGameList]=useState();
  const [gameListByGenres,setGameListByGenres]=useState([]);
  const [selectedGenreName,setSelectedGenreName]=useState('Action');

  useEffect(()=>{
    getAllGamesList();
    getGameListByGenresId(4);
  },[])

  const getAllGamesList=()=>{
    GlobalAPI.getAllGames.then((resp)=>{
        setAllGameList(resp.data.results)
    })
  }

  const getGameListByGenresId=(id)=>{
    GlobalAPI.getGameListByGenreId(id).then((resp)=>{
        setGameListByGenres(resp.data.results)
    })
  }
  
  return (
    <div className='grid grid-cols-4 px-8'>
        <div className='absolute top-20 z-50 flex md:hidden bg-[#111827] ]'>
          <div className='pr-3'>
          <HiMenu className='text-[30px] bg-[#76a8f75e] 
          w-[40px] h-[40px] p-1 rounded-lg cursor-pointer'
          onClick={()=>setToggle(!toggle)}/>
          </div>
          
          {toggle?
          <div>
            <GenreList genreId={(genreId)=>getGameListByGenresId(genreId)}
            selectedGenreName={(name)=>setSelectedGenreName(name)}    
            />
          </div>
          :null}
        </div>

        <div className='hidden md:block'>
            <GenreList genreId={(genreId)=>getGameListByGenresId(genreId)}
            selectedGenreName={(name)=>setSelectedGenreName(name)}    
            />
        </div>

        <div className='col-span-4 md:col-span-3'>
          {allGameList?.length>0&&gameListByGenres.length>0?
          <div> 
            <Banner gameBanner={allGameList[0]}/>
            <Survey/>
            <TrendingGames gameList={allGameList}/>
            <GamesByGenresId gameList={gameListByGenres}
            selectedGenreName={selectedGenreName}/>
          </div>
            :null}
        </div>
    </div>
  )
}

export default Home