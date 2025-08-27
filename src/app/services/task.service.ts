import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../models/task';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private baseUrl = 'http://localhost:8080/tasks'; // ajuste para a URL do Render no prod

  constructor(private http: HttpClient) {}

  list(): Observable<Task[]> { return this.http.get<Task[]>(this.baseUrl); }
  create(task: Partial<Task>): Observable<Task> { return this.http.post<Task>(this.baseUrl, task); }
  update(id: number, task: Partial<Task>): Observable<Task> { return this.http.put<Task>(`${this.baseUrl}/${id}`, task); }
  remove(id: number) { return this.http.delete(`${this.baseUrl}/${id}`); }
  toggle(id: number): Observable<Task> { return this.http.put<Task>(`${this.baseUrl}/${id}/toggle`, {}); }
}
