import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RandomComponent } from './random/random';
import { ListComponent } from './list/list';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [RouterOutlet, RandomComponent, ListComponent]
})
export class App {
  protected readonly title = signal('lab11');
  myText: string = 'Przypisana zawartosc aplikacji czy cos';
}
