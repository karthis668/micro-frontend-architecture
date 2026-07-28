import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
export interface Movie {
  id: number;
  title: string;
  posterURL: string;
  imdbId: string;
}
@Service()
export class MovieApi {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.sampleapis.com/movies';

  getMoviesByCategory(category: string): Observable<Movie[]> {
    console.log(`Fetching movies for category: ${category}`);
    return this.http.get<Movie[]>(`${this.baseUrl}/${category}`);
  }
}
