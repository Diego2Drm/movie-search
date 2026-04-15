import { Movie } from "../interface/movie-interface";
import { MovieResponseInterface } from "../interface/movie-response-interface";


export class MovieMapper {
  static mapMovie(item: MovieResponseInterface): Movie {
    return {
      imdbID: item.imdbID,
      poster: item.Poster,
      title: item.Title,
      genre: item.Genre,
      plot: item.Plot,
      director: item.Director,
      writers: item.Writer,
      actors: item.Actors,
      imdbRating: item.imdbRating,
      imdbVotes: item.imdbVotes,
    }
  }
}