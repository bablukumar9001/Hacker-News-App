import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Subject, takeUntil, debounceTime, distinctUntilChanged,
  switchMap, catchError, of, BehaviorSubject, combineLatest
} from 'rxjs';
import { HackerNewsService } from './services/hacker-news.service';
import { Story, PaginatedResponse } from './models/story.model';
import { HeaderComponent } from './components/header/header.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { StoryListComponent } from './components/story-list/story-list.component';
import { PaginationComponent } from './components/pagination/pagination.component';

const LIMIT = 25;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SearchBarComponent, StoryListComponent, PaginationComponent],
  template: `
    <div class="min-h-screen bg-[#f6f6ef]">
      <app-header></app-header>
      <main class="px-4 py-6 pb-16">
        <div class="max-w-4xl mx-auto">

          <!-- Toolbar -->
          <div class="flex gap-3 mb-5">
            <div class="flex-1">
              <app-search-bar [value]="searchValue" (onChange)="onSearch($event)"></app-search-bar>
            </div>
            <button
              (click)="refresh()"
              [disabled]="loading"
              class="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 font-medium shadow-sm hover:border-orange-400 hover:text-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span [class.animate-spin]="loading">↺</span>
              Refresh
            </button>
          </div>

          <app-story-list
            [stories]="stories"
            [loading]="loading"
            [error]="error"
            [currentPage]="currentPage"
            [limit]="limit"
          ></app-story-list>

          <app-pagination
            [currentPage]="currentPage"
            [totalPages]="totalPages"
            [total]="total"
            [limit]="limit"
            (onPageChange)="onPageChange($event)"
          ></app-pagination>

        </div>
      </main>
    </div>
  `,
})
export class AppComponent implements OnInit, OnDestroy {
  stories: Story[] = [];
  loading = true;
  error: string | null = null;
  total = 0;
  totalPages = 0;
  currentPage = 1;
  limit = LIMIT;
  searchValue = '';

  private destroy$ = new Subject<void>();
  private search$ = new BehaviorSubject<string>('');
  private page$ = new BehaviorSubject<number>(1);
  private refresh$ = new BehaviorSubject<void>(undefined);

  constructor(private readonly hackerNewsService: HackerNewsService) {}

  ngOnInit(): void {
    combineLatest([
      this.search$.pipe(debounceTime(400), distinctUntilChanged()),
      this.page$,
      this.refresh$,
    ])
      .pipe(
        switchMap(([search, page]) => {
          this.loading = true;
          this.error = null;
          return this.hackerNewsService.getNewestStories({ page, limit: this.limit, search }).pipe(
            catchError((err) => {
              this.error = err?.message || 'Failed to fetch stories';
              this.loading = false;
              return of(null);
            })
          );
        }),
        takeUntil(this.destroy$)
      )
      .subscribe((result: PaginatedResponse<Story> | null) => {
        if (result) {
          this.stories = result.data;
          this.total = result.total;
          this.totalPages = result.totalPages;
          this.currentPage = result.page;
        }
        this.loading = false;
      });
  }

  onSearch(value: string): void {
    this.searchValue = value;
    this.page$.next(1);
    this.search$.next(value);
  }

  onPageChange(page: number): void {
    this.page$.next(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  refresh(): void {
    this.refresh$.next();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
