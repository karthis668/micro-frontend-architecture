import { Component, inject, signal } from '@angular/core';
import { MovieCard, type Movie } from '../movie-card/movie-card';
import { SIGNAL } from '@angular/core/primitives/signals';
import { MovieApi } from '../services/movie-api';
import {MatGridListModule} from '@angular/material/grid-list';

@Component({
  selector: 'app-shell-home',
  imports: [MovieCard, MatGridListModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  homeMoviesList = signal<any[]>([]);
  private movieService = inject(MovieApi);
  

  async ngOnInit() {
    await this.movieService.getMoviesByCategory('classic').subscribe((movies) => {
      console.log('Movies fetched:', movies);
      const validMovies: any[] = [];
    
    movies.forEach(movie => {
      const img = new Image();
      img.src = movie.posterURL;
      
      // If the image loads smoothly (200 OK), push it to your active view signal array
      img.onload = () => {
        validMovies.push(movie);
        this.homeMoviesList.set([...validMovies]);
      };
      
      // If it throws a 404 error, it skips it entirely!
      img.onerror = () => {
        console.warn(`Hiding movie "${movie.title}" due to broken poster 404.`);
      };
    });
    });
  }

  watchNow(movie: any) {
    // Implementation for watching a movie
  }

  playVideo(movieId: number) {
    console.log(`Playing video for movie ID: ${movieId}`);
    // Implementation for playing the video
  }
}
