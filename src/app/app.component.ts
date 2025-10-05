import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  tasks = [
    {
      title: 'Design Homepage Layout',
      description: 'Create wireframes and a mockup for the new homepage layout.'
    },
    {
      title: 'Update User Profile Feature',
      description: 'Enhance the user profile page with new fields and validation.'
    },
    {
      title: 'Fix Bugs in Task Management Module',
      description: 'Resolve the bugs reported in the task management module.'
    },
    {
      title: 'Develop Notification System',
      description: 'Implement a notification system for task updates.'
    },
    {
      title: 'Code Review for Authentication Module',
      description: 'Conduct a code review for the recently developed authentication module.',
    },
    ]

    title = "";
    description = ""
    newTitle = new FormControl('', Validators.required);
    newDescription = new FormControl('', Validators.required);
    addFromControlTask() {
      if (this.newTitle.invalid || this.newDescription.invalid) {
        window.alert("Please enter title or description!")
        return;
      }

      const task = {
        title:this.newTitle.value || '',
        description: this.newDescription.value || ''
      }
     
      this.tasks = [...this.tasks, task];
     
      this.newTitle.reset();
      this.newDescription.reset();
    }
    addTask() {
      const task = {
        title: this.title,
        description: this.description

      };
      // console.log('adding task: ', task);
      this.tasks = [...this.tasks, task];
      this.title = '';
      this.description = '';
      // console.log('tasks: ', this.tasks);
    }
   
    
}
