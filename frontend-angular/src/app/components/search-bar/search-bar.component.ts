import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm
                focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
      <span class="pl-4 pr-2 text-gray-400 pointer-events-none">🔍</span>
      <input
        type="search"
        class="flex-1 border-none outline-none py-2.5 pr-2 text-sm text-gray-700 placeholder-gray-400 bg-transparent"
        [ngModel]="value"
        (ngModelChange)="onChange.emit($event)"
        [placeholder]="placeholder"
        aria-label="Search stories"
        style="-webkit-appearance: none;"
      />
      <button
        *ngIf="value"
        class="px-3 text-gray-400 hover:text-gray-600 transition-colors text-sm"
        (click)="onChange.emit('')"
        aria-label="Clear search"
      >✕</button>
    </div>
  `,
})
export class SearchBarComponent {
  @Input() value = '';
  @Input() placeholder = 'Search stories by title or author...';
  @Output() onChange = new EventEmitter<string>();
}
