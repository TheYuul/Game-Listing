import React, { useEffect, useState } from 'react'
import GenreList from '../components/GenreList'
import GlobalAPI from '../services/GlobalAPI'
import Banner from '../components/Banner';
import TrendingGames from '../components/TrendingGames';
import GamesByGenresId from '../components/GamesByGenresId';

function Home() {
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
        <div className='hidden md:block'>
            <GenreList genreId={(genreId)=>getGameListByGenresId(genreId)}
            selectedGenreName={(name)=>setSelectedGenreName(name)}    
            />
        </div>
        <div className='col-span-4 md:col-span-3'>
          {allGameList?.length>0&&gameListByGenres.length>0?
          <div> 
            <Banner gameBanner={allGameList[0]}/>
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