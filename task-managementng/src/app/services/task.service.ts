import { computed, Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root', // Single shared instance across the whole app
})
export class TaskService {
  // Source-of-truth state stored in a writable signal
  readonly #tasks = signal<Task[]>([
    { id: 1, title: 'Set up TaskService with signals', completed: false },
    { id: 2, title: 'Test instant count update on completion', completed: false },
    { id: 3, title: 'Push progress to GitHub', completed: true },
  ]);

  // Read-only exposure of the task list
  readonly tasks = this.#tasks.asReadonly();

  // Derived reactive counts (automatically recalculate when #tasks updates)
  readonly totalCount = computed(() => this.#tasks().length);

  readonly completedCount = computed(
    () => this.#tasks().filter((task) => task.completed).length
  );

  readonly pendingCount = computed(
    () => this.#tasks().filter((task) => !task.completed).length
  );

  // Add a new task immutably
  addTask(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;

    const newTask: Task = {
      id: Date.now(),
      title: trimmed,
      completed: false,
    };

    this.#tasks.update((current) => [...current, newTask]);
  }

  // Toggle completed state — updates derived counts immediately without reload
  toggleTaskCompletion(id: number): void {
    this.#tasks.update((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }
}