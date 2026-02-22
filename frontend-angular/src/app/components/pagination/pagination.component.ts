import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav *ngIf="totalPages >= 2"
      class="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 px-1"
      aria-label="Pagination">

      <span class="text-sm text-gray-500 order-2 sm:order-1">
        Showing <strong class="text-gray-700">{{ start }}–{{ end }}</strong> of
        <strong class="text-gray-700">{{ total }}</strong> stories
      </span>

      <div class="flex items-center gap-1 order-1 sm:order-2 flex-wrap justify-center">
        <!-- Prev -->
        <button
          [disabled]="currentPage === 1"
          (click)="onPageChange.emit(currentPage - 1)"
          aria-label="Previous page"
          class="px-3 py-1.5 text-sm font-medium border rounded-md transition-colors
            bg-white border-gray-200 text-gray-700
            hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50
            disabled:opacity-40 disabled:cursor-not-allowed">
          ← Prev
        </button>

        <!-- Page numbers -->
        <ng-container *ngFor="let page of pages; trackBy: trackPage">
          <span *ngIf="page === '...'" class="px-2 text-gray-400 text-sm select-none">…</span>
          <button
            *ngIf="page !== '...'"
            (click)="onPageChange.emit(+page)"
            [attr.aria-label]="'Page ' + page"
            [attr.aria-current]="page === currentPage ? 'page' : null"
            [class]="page === currentPage ? activePageCls : defaultPageCls">
            {{ page }}
          </button>
        </ng-container>

        <!-- Next -->
        <button
          [disabled]="currentPage === totalPages"
          (click)="onPageChange.emit(currentPage + 1)"
          aria-label="Next page"
          class="px-3 py-1.5 text-sm font-medium border rounded-md transition-colors
            bg-white border-gray-200 text-gray-700
            hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50
            disabled:opacity-40 disabled:cursor-not-allowed">
          Next →
        </button>
      </div>
    </nav>
  `,
})
export class PaginationComponent implements OnChanges {
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() total = 0;
  @Input() limit = 25;
  @Output() onPageChange = new EventEmitter<number>();

  pages: (number | string)[] = [];
  start = 0;
  end = 0;

  readonly activePageCls = 'min-w-[36px] px-3 py-1.5 text-sm font-medium border rounded-md transition-colors bg-orange-500 border-orange-500 text-white shadow-sm cursor-pointer';
  readonly defaultPageCls = 'min-w-[36px] px-3 py-1.5 text-sm font-medium border rounded-md transition-colors bg-white border-gray-200 text-gray-700 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 cursor-pointer';

  ngOnChanges(): void {
    this.pages = this.buildPages();
    this.start = (this.currentPage - 1) * this.limit + 1;
    this.end = Math.min(this.currentPage * this.limit, this.total);
  }

  trackPage(_: number, page: number | string): string {
    return String(page);
  }

  private buildPages(): (number | string)[] {
    if (this.totalPages <= 7) {
      return Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }
    const delta = 2;
    const pages: (number | string)[] = [];
    const left = Math.max(2, this.currentPage - delta);
    const right = Math.min(this.totalPages - 1, this.currentPage + delta);
    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < this.totalPages - 1) pages.push('...');
    pages.push(this.totalPages);
    return pages;
  }
}
