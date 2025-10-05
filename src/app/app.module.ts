import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DisplayDataDirective } from './display-data.directive';
import { DisplayIfDirective } from './display-if.directive';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddTaskDirective } from './add-task.directive';
import { EventDirective } from './event.directive';
import { ChangeColorDirective } from './change-color.directive';

@NgModule({
  declarations: [
    AppComponent,
    DisplayDataDirective,
    DisplayIfDirective,
    AddTaskDirective,
    EventDirective,
    ChangeColorDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
    FormsModule, 
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
