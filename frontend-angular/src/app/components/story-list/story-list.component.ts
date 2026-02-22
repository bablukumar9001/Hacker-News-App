import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Story } from '../../models/story.model';
import { StoryItemComponent } from '../story-item/story-item.component';

@Component({
  selector: 'app-story-list',
  standalone: true,
  imports: [CommonModule, StoryItemComponent],
  template: `
    <!-- Error -->
    <div *ngIf="error"
      class="bg-white rounded-xl border border-gray-200 shadow-sm text-center py-16 px-6">
      <p class="text-4xl mb-3">⚠️</p>
      <p class="text-base font-semibold text-gray-800 mb-1">{{ error }}</p>
      <p class="text-sm text-gray-400">Please check your connection and try again.</p>
    </div>

    <!-- Skeleton loading -->
    <div *ngIf="!error && loading"
      class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div *ngFor="let i of skeletons"
        class="flex gap-3 px-4 py-3.5 border-b border-gray-100 animate-pulse">
        <div class="w-7 h-4 bg-gray-200 rounded mt-0.5 shrink-0"></div>
        <div class="flex-1 space-y-2">
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          <div class="h-3 bg-gray-200 rounded w-2/5"></div>
        </div>
      </div>
    </div>

    <!-- Empty -->
    <div *ngIf="!error && !loading && stories.length === 0"
      class="bg-white rounded-xl border border-gray-200 shadow-sm text-center py-16 px-6">
      <p class="text-4xl mb-3">🔍</p>
      <p class="text-base font-semibold text-gray-800 mb-1">No stories found</p>
      <p class="text-sm text-gray-400">Try adjusting your search term.</p>
    </div>

    <!-- Stories -->
    <div *ngIf="!error && !loading && stories.length > 0"
      class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden" role="list">
      <app-story-item
        *ngFor="let story of stories; let i = index"
        [story]="story"
        [rank]="startRank + i"
      ></app-story-item>
    </div>
  `,
})
export class StoryListComponent {
  @Input() stories: Story[] = [];
  @Input() loading = false;
  @Input() error: string | null = null;
  @Input() currentPage = 1;
  @Input() limit = 25;

  skeletons = Array(10).fill(0);

  get startRank(): number {
    return (this.currentPage - 1) * this.limit + 1;
  }
}
