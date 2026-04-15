import { Component, input } from '@angular/core';
import { Movie } from '../../interface/movie-interface';

@Component({
  selector: 'app-card-component',
  imports: [],
  templateUrl: './card-component.html',
  styleUrl: './card-component.scss',
})
export class CardComponent {

  movie = input.required<Movie | null>();
}
