import { Component, inject,Injector, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovieCard } from '../../../shell/src/app/movie-card/movie-card';
import { MovieApi } from '../../../shell/src/app/services/movie-api';
import {MatGridListModule} from '@angular/material/grid-list';

@Component({
  selector: 'app-movies-root',
  imports: [RouterOutlet,MovieCard,MatGridListModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App implements OnInit {
  protected readonly title = signal('movies');
  horrorMoviesList = signal<any[]>([]);
  private injector = inject(Injector);
  private movieService = inject(MovieApi);
  

  async ngOnInit() {
    await this.movieService.getMoviesByCategory('animation').subscribe((movies) => {
      console.log('Movies fetched:', movies);
      const validMovies: any[] = [];
    
    movies.forEach(movie => {
      const img = new Image();
      img.src = movie.posterURL;
      
      // If the image loads smoothly (200 OK), push it to your active view signal array
      img.onload = () => {
        validMovies.push(movie);
        this.horrorMoviesList.set([...validMovies]);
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
