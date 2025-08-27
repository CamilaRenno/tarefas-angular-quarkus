import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = false;

  constructor(private service: TaskService) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.loading = true;
    this.service.list().subscribe({
      next: data => { this.tasks = data; this.loading = false; },
      error: _ => this.loading = false
    });
  }

  addTask(evt: {title: string; description?: string}) {
    this.service.create({ title: evt.title, description: evt.description, done: false })
      .subscribe(() => this.load());
  }

  toggle(task: Task) {
    if (!task.id) return;
    this.service.toggle(task.id).subscribe(() => this.load());
  }

  remove(task: Task) {
    if (!task.id) return;
    this.service.remove(task.id).subscribe(() => this.load());
  }
}
