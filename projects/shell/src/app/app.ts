import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import {MatGridListModule} from '@angular/material/grid-list';


@Component({
  selector: 'app-shell-root',
  imports: [RouterOutlet, Header,MatGridListModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('shell');
}
