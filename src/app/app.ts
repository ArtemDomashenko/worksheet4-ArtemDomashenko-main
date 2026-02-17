import { Component } from '@angular/core';
import { Addmovie } from './addmovie/addmovie';
import { Listmovies } from './listmovies/listmovies';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Addmovie, Listmovies],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}