import { Component, effect, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { CardComponent } from "./components/card-component/card-component";
import { MovieServices } from './services/movie-services';
import type { Movie } from './interface/movie-interface';
import { EmptyCardComponent } from './components/empty-card-component/empty-card-component';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CardComponent, EmptyCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('movie-search');
  movieService = inject(MovieServices)

  // movieSearch = signal<Movie | null>(null)

  // constructor() {
  //   // this.movieSearch.set(this.movieService.movieSearch())
  //   effect(() => {
  //     console.log(this.movieService.movieSearch())
  //   })
  // }

  form = new FormGroup({
    titleMovie: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  handleSubmit() {
    const titleMovie = this.form.value.titleMovie?.trim() ?? '';
    if (!titleMovie) return;
    this.movieService.loadMovieSearch(titleMovie)
    this.form.reset()
  }
}