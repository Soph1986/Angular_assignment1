import { Directive, TemplateRef, ViewContainerRef, Input } from '@angular/core';

@Directive({
  selector: '[appDisplayData]'
})
export class DisplayDataDirective {

  constructor(private templateRef: TemplateRef<any>, private viewContainer: ViewContainerRef) { }
  


    @Input() set appDisplayDataOf(collection:any[]) {
      this.viewContainer.clear();
      for (let item of collection) {
        this.viewContainer.createEmbeddedView(this.templateRef, {
          $implicit: item

        })
      }
    }
    
}
