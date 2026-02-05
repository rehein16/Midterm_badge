import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

// src/app/services/data.service.ts
@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  // Requirement: returns an Observable and implements basic caching
  public readonly posts$ = this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts').pipe(
    shareReplay(1)
  );
}
