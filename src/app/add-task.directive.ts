import { Directive, ElementRef, EventEmitter, HostListener, Input, Output, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appAddTask]'
})
export class AddTaskDirective {

  constructor(private el: ElementRef) { }

  @Input() appAddTask: string = '';

  @Output() appAddTaskChange = new EventEmitter<String>();
  @HostListener('input', ['$event.target.value'])userInput(value:string) {
    this.appAddTaskChange.emit(value)
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['appAddTask']) {
      this.el.nativeElement.value = this.appAddTask;
    }
  
  }
}
