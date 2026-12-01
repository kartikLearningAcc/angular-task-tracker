import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  template: `
    <section class="task-panel">
      <h2>Task Tracker</h2>

      <!-- Reactive counts driven by computed() signals -->
      <div class="counts">
        <span>Total: <strong>{{ taskService.totalCount() }}</strong></span>
        <span>Completed: <strong>{{ taskService.completedCount() }}</strong></span>
        <span>Pending: <strong>{{ taskService.pendingCount() }}</strong></span>
      </div>

      <!-- Optional form to add a new task -->
      <form (submit)="handleAdd($event)">
        <input
          type="text"
          placeholder="Enter a new task..."
          [value]="newTitle()"
          (input)="newTitle.set($any($event.target).value)"
        />
        <button type="submit">Add Task</button>
      </form>

      <!-- Task list with instant completion toggle -->
      <ul>
        @for (task of taskService.tasks(); track task.id) {
          <li>
            <label>
              <input
                type="checkbox"
                [checked]="task.completed"
                (change)="taskService.toggleTaskCompletion(task.id)"
              />
              <span [style.text-decoration]="task.completed ? 'line-through' : 'none'">
                {{ task.title }}
              </span>
            </label>
          </li>
        } @empty {
          <li>No tasks yet.</li>
        }
      </ul>
    </section>
  `,
})
export class TaskListComponent {
  // Retrieve shared TaskService via inject()
  readonly taskService = inject(TaskService);

  // Local input draft state
  readonly newTitle = signal('');

  handleAdd(event: Event): void {
    event.preventDefault();
    this.taskService.addTask(this.newTitle());
    this.newTitle.set('');
  }
}