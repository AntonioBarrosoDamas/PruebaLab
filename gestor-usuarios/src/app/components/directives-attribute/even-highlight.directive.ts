import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  standalone: true,
  selector: '[appEvenHighlight]'
})
export class EvenHighlightDirective implements OnChanges {
  @Input('appEvenHighlight') id?: number;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    const esPar = (this.id ?? 0) % 2 === 0;
    if (esPar) {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#cbcfd1ff');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'background-color');
    }
  }
}
