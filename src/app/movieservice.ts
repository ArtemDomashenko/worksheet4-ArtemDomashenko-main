import { Injectable } from '@angular/core';

@Injectable()
export class MovieService {
  private movies: any[] = [];

  addMovie(movie: any) {
    this.movies.push(movie);
  }

  getMovies() {
    return this.movies;
  }
}