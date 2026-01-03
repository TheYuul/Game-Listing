import axios from "axios";

const key="36fb4961fadb4ca9b6bad5d283656ee2";
const axiosCreate=axios.create({
    baseURL:'https://api.rawg.io/api'
})

const getGenreList=axiosCreate.get('/genres?key='+key);
const getAllGames=axiosCreate.get('/games?key='+key);
const getGameListByGenreId=(id)=>axiosCreate.get('/games?key='+key+'&genres='+id)
const getMovieDetails=(id)=>axiosCreate.get('/games?key='+key+'genres='+id)

export default{
    getGenreList,
    getAllGames,
    getGameListByGenreId,
    getMovieDetails
}