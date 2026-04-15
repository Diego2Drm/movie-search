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
  movieExists = signal<boolean>(false)

  loadMovieSearch(movie: string) {
    this.http.get<MovieResponseInterface>(`${environment.movie}${movie}`).subscribe({
      next: (res) => {
        if (!res || !res.Title || !res.imdbID) {
          console.warn('No se encontró la película')
          this.movieSearch.set(null)
          this.movieExists.set(true);
          return;
        }

        const movie = MovieMapper.mapMovie(res)
        if (!movie || !movie.title) {
          console.warn('La película no existe o no es válida');
          this.movieSearch.set(null);
          this.movieExists.set(true)
          return;
        }
        this.movieExists.set(false)
        this.movieSearch.set(movie)
      },
      error: (err) => {
        console.error('Error loading movie:', err)
      },
      complete: () => {
        console.log('Movie search completed')
      }
    })
  }

}