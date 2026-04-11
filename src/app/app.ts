import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { CardComponent } from "./components/card-component/card-component";

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('movie-search');
  // titleMovie = signal<string>('');

  form = new FormGroup({
    titleMovie: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  handleSubmit() {
    const titleMovie = this.form.value.titleMovie?.trim() ?? '';
    if (!titleMovie) return;

    console.log(titleMovie);
    this.form.reset()
  }

}
