import { Injectable } from '@angular/core';

export type Movie = {
  title: string;
  director: string;
  year: string;
};

@Injectable({ providedIn: 'root' })
export class MovieService {
  movies: Movie[] = [];

  addMovie(movie: Movie) {
    this.movies.push(movie);
  }

  deleteMovie(index: number) {
    this.movies.splice(index, 1);
  }
}