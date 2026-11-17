import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Svg } from './svg/svg';

@Component({
  imports: [RouterOutlet, Svg],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('interactive-world-map');
}
