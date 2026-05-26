import { Component, inject, signal } from '@angular/core';
import { Task } from '../models/task';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TasksService } from '../services/tasks-service';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-tasklist',
  imports: [RouterLink, CommonModule],
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.css',
})
export class Tasklist {
  tasksService = inject(TasksService);

  ngOnInit() {
    this.tasksService.getTasks();
  }
}
