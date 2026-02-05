import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { map } from 'rxjs';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, TruncatePipe],
  template: `
    <div class="container">
      <h1><i class="fa fa-list"></i> Services</h1>
      <input type="text"
             [ngModel]="searchTerm()"
             (ngModelChange)="searchTerm.set($event)"
             placeholder="Search by title or body..."
             class="search-box">
      <hr>
      <div *ngFor="let post of filteredPosts$ | async">
        <h4>{{ post.title | uppercase }}</h4>
        <p>{{ post.body | truncate:80 }}</p>
        <hr>
      </div>
    </div>
  `
})
export class Services {
  private dataService = inject(DataService);
  searchTerm = signal('');

  // Requirement: Observables search input stream + data stream
  filteredPosts$ = this.dataService.posts$.pipe(
    map(posts => posts.filter(p =>
      p.title.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
      p.body.toLowerCase().includes(this.searchTerm().toLowerCase())
    ))
  );
}
