import { Component, inject } from '@angular/core';
import { MovieService } from '../movie-service';

@Component({
  selector: 'app-listmovies',
  standalone: true,
  templateUrl: './listmovies.html',
  styleUrl: './listmovies.css',
})
export class Listmovies {
  movieService = inject(MovieService);

  remove(index: number) {
    this.movieService.deleteMovie(index);
  }
}