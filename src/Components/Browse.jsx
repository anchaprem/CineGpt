import React from 'react';
import usePopularmovies from '../hooks/usePopularmovies';
import useMovieCategories from '../hooks/useMovieCategories';
import Header from './Header';
import Maincontainer from './Maincontainer';
import { useSelector } from 'react-redux';
import Searchgemini from './Searchgemini';


  
const Browse = () => {
  usePopularmovies(); 
  useMovieCategories(); 
const isGeminiSearchEnabled = useSelector((store) => store.gemini.isGeminiSearchEnabled);
  return (
    <div>
      <Header/>
      {isGeminiSearchEnabled ?
      <Searchgemini />: <Maincontainer/>}
      
     
    </div>
  );
};

export default Browse;