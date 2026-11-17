import { Component, signal } from '@angular/core';
import { Svg } from './svg/svg';

@Component({
  imports: [Svg],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('interactive-world-map');
}
