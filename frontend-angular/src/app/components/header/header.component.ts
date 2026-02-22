import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="bg-[#ff6600] sticky top-0 z-50 shadow-md">
      <div class="max-w-4xl mx-auto px-4 py-2.5 flex items-center gap-4">
        <div class="flex items-center gap-2">
          <span class="bg-white text-[#ff6600] font-bold text-xs w-6 h-6 flex items-center justify-center rounded-sm">
            ▲
          </span>
          <span class="text-white font-bold text-base tracking-wide">Hacker News</span>
        </div>
        <nav>
          <span class="text-orange-100 text-sm font-medium">newest</span>
        </nav>
      </div>
    </header>
  `,
})
export class HeaderComponent {}
