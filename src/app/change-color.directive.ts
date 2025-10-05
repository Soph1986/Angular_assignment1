import { Directive, ElementRef, HostBinding, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appChangeColor]'
})
export class ChangeColorDirective {

  constructor(private renderer2: Renderer2, private el: ElementRef) { }

  @HostListener('mouseenter') onHover() {
    this.renderer2.setStyle(this.el.nativeElement, 'backgroundColor', 'yellow' )
  }
  @HostListener('mouseleave') onLeave() {
    this.renderer2.setStyle(this.el.nativeElement, 'backgroundColor', '')
  }

}
