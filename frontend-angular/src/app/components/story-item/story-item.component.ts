import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Story } from '../../models/story.model';

@Component({
  selector: 'app-story-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="flex gap-3 px-4 py-3.5 bg-white border-b border-gray-100 last:border-b-0 hover:bg-orange-50/30 transition-colors">
      <span class="flex-shrink-0 w-7 text-right text-gray-400 text-sm font-medium pt-0.5">
        {{ rank }}
      </span>
      <div class="flex-1 min-w-0">
        <div class="flex flex-wrap items-baseline gap-1.5 mb-1">
          <a
            [href]="story.url || hnCommentsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[15px] font-semibold text-gray-900 hover:text-orange-500 visited:text-gray-500 transition-colors leading-snug break-words"
          >{{ story.title }}</a>
          <span *ngIf="story.url" class="text-xs text-gray-400 shrink-0">({{ domain }})</span>
          <span *ngIf="!story.url"
            class="text-[11px] text-white bg-orange-500 rounded px-1.5 py-0.5 shrink-0">
            self
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span class="text-orange-500 font-semibold">▲ {{ story.score }} pts</span>
          <span>by <strong class="text-gray-600 font-medium">{{ story.by }}</strong></span>
          <span>{{ timeAgo }}</span>
          <a [href]="hnCommentsUrl" target="_blank" rel="noopener noreferrer"
            class="text-gray-400 hover:text-orange-500 transition-colors">
            💬 {{ story.descendants ?? 0 }} comments
          </a>
        </div>
      </div>
    </article>
  `,
})
export class StoryItemComponent implements OnInit {
  @Input({ required: true }) story!: Story;
  @Input() rank = 0;

  hnCommentsUrl = '';
  domain = '';
  timeAgo = '';

  ngOnInit(): void {
    this.hnCommentsUrl = `https://news.ycombinator.com/item?id=${this.story.id}`;
    this.domain = this.story.url ? this.getHostname(this.story.url) : '';
    this.timeAgo = this.formatTime(this.story.time);
  }

  private getHostname(url: string): string {
    try { return new URL(url).hostname.replace('www.', ''); }
    catch { return ''; }
  }

  private formatTime(timestamp: number): string {
    const s = Math.floor(Date.now() / 1000 - timestamp);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  }
}
