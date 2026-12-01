import { Component, input, output } from '@angular/core';

export interface TaskItem {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-card',
  template: `
    <article>
      <h3>{{ task().title }}</h3>

      @if (task().completed) {
        <span>Status: Completed</span>
      } @else {
        <span>Status: Pending</span>
      }

      <button
        type="button"
        [attr.aria-pressed]="task().completed"
        (click)="onToggleClick()"
      >
        {{ task().completed ? 'Mark Pending' : 'Mark Complete' }}
      </button>
    </article>
  `
})
export class TaskCardComponent {
  task = input.required<TaskItem>();
  toggle = output<number>();

  onToggleClick(): void {
    this.toggle.emit(this.task().id);
  }
}
