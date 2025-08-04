import { Addmovie, DeleteMovie, updateMovie } from "./action1(Movie Site)"

const initialState = {
     movies: [
        {
            id: "1",
            title: "The Dark Knight",
            poster: "https://static.posters.cz/image/350/197743.jpg",
            rate: 4,
            description: "When a sadistic serial killer begins murdering key political figures in Gotham, the Batman is forced to investigate the city's hidden corruption and question his family's involvement.",             
        }

     ],
    
}

export const movieReducer = (state = initialState, { type, payload }) => {
  switch (type) {

  case Addmovie:
    console.log(payload)
    return { ...state, movies: [...state.movies, payload] }

  case DeleteMovie:
    return { ...state, movies: state.movies.filter(movie => movie.id !== payload) }

  case updateMovie:
    return {...state, movies:state.movies.map(movie=> movie.id === payload.id ? movie=payload.data : movie)}

  default:
    return state
  }
}
                                                                                                                               