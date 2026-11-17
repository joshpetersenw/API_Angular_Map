import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-svg',
  styleUrl: './svg.css',
  templateUrl: './svg.html',
})
export class Svg {
  @Output() countrySelected = new EventEmitter<string>();

  private selectedElement: SVGPathElement | null = null;

  onMouseEnter(event: MouseEvent) {
    const target = event.currentTarget as SVGPathElement;
    target.style.stroke = '#D9B08C';
    target.style.strokeWidth = '1.5px';
  }
  onMouseLeave(event: MouseEvent) {
    const target = event.currentTarget as SVGPathElement;

    if (target !== this.selectedElement) {
      target.style.stroke = '';
      target.style.strokeWidth = '';
    }
  }

  onMouseClick(event: PointerEvent) {
    const target = event.currentTarget as SVGPathElement;

    if (this.selectedElement && this.selectedElement !== target) {
      this.selectedElement.style.fill = '';
      this.selectedElement.style.stroke = '';
      this.selectedElement.style.strokeWidth = '';
    }

    target.style.fill = '#8E3B24';
    target.style.stroke = '#D9B08C';
    target.style.strokeWidth = '1.5px';

    this.selectedElement = target;
    if (target.id) {
      this.countrySelected.emit(target.id);
    }
  }
}