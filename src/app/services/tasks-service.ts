import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Task } from '../models/task';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  tasks = signal<Task[]>([]);
  http = inject(HttpClient);
  private apiURL = 'https://mocki.io/v1/0ccc1a87-f42a-44d3-895e-09feb28c7219';

  getTasks() {
    this.http.get<Task[]>(this.apiURL).subscribe( {
      next: (data) => {
          this.tasks.update((oldTaks) => data );
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log('completed');
      }
    })

  }

  getTaskById(id: number): Task {
    return this.tasks().find((task) => task.id == id)!;
  } 

}