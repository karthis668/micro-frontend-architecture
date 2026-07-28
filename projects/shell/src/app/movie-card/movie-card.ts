import { Component, EventEmitter, input, output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface Movie {
  id: number;
  title: string;
  posterURL: string;
  imdbId: string;
}


@Component({
  selector: 'app-shell-movie-card',
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.scss',
})
export class MovieCard {
  movie = input.required<Movie>();
  wartchnow = output<number>();
  isImageValid = signal<boolean>(true);

  handleImageError() {
    this.isImageValid.set(false); 
  }


  onWatch() {
    this.wartchnow.emit(this.movie().id);
  }

  
}
