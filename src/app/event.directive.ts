import { Directive, Input, Output, EventEmitter, Host, HostListener } from '@angular/core';

@Directive({
  selector: '[appEvent]'
})
export class EventDirective {


  @Output() appEvent = new EventEmitter<void>();
  @HostListener('click')
  addTask(){
      this.appEvent.emit();
  }


}
