import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import type { Movie } from '../interface/movie-interface';
import type { MovieResponseInterface } from '../interface/movie-response-interface';
import { MovieMapper } from '../mapper/movie.mapper';

@Injectable({
  providedIn: 'root',
})
export class MovieServices {
  private http = inject(HttpClient);

  movieSearch = signal<Movie | null>(null)

  constructor() {
    this.loadMovieSearch()
  }

  loadMovieSearch() {
    this.http.get<MovieResponseInterface>(environment.movie).subscribe((res) => {
      const movie = MovieMapper.mapMovie(res)
      this.movieSearch.set(movie)
    })
  }

}