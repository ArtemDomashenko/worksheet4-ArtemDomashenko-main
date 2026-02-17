import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../movie-service';

@Component({
  selector: 'app-addmovie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './addmovie.html',
  styleUrl: './addmovie.css',
})
export class Addmovie {
  title = '';
  director = '';
  year = '';

  movieService = inject(MovieService);

  add() {
    this.movieService.addMovie({
      title: this.title,
      director: this.director,
      year: this.year,
    });

    this.title = '';
    this.director = '';
    this.year = '';
  }
}