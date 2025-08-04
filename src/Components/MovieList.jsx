import React from 'react'
import { useSelector } from 'react-redux';
import MovieCard from './MovieCard';

const MovieList = () => {
    const movies = useSelector(state => state.movies)
  console.log(movies)

  return (
    <div>
        {
            movies.map(movie =>
                <MovieCard movie={movie}/>
            )
        }
    </div>
  )
}

export default MovieList