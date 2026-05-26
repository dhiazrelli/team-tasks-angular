import { Component, inject, signal } from '@angular/core';
import { TasksService } from '../services/tasks-service';
import { Task } from '../models/task';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-taskdetails',
  imports: [CommonModule],
  templateUrl: './taskdetails.html',
  styleUrl: './taskdetails.css',
})
export class Taskdetails {
  task: Task | null = null;
  service = inject(TasksService);
  route = inject(ActivatedRoute);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      this.task = this.service.getTaskById(Number(id));
    }
  }

}
