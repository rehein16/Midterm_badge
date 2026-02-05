import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html', // Point to the HTML file, not the string template
  styleUrl: './home.css'      // Link the specific CSS
})

// src/app/components/home/home.ts
export class Home {
  private dataService = inject(DataService);
  // Requirement: RxJS map to take first 5 records
  latestPosts$ = this.dataService.posts$.pipe(map(posts => posts.slice(0, 5)));
}
