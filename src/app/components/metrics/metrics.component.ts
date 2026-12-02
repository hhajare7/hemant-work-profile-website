import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/portfolio-data';

@Component({
  selector: 'app-metrics',
  standalone: true,
  imports: [],
  template: `
    <section id="metrics" class="py-12 bg-[#FFFFFF] border-y border-[#F3EFE6] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          @for (stat of stats; track stat.label) {
            <div class="premium-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF] font-bold">
                    {{ stat.label }}
                  </span>
                  <span class="w-2.5 h-2.5 rounded-full bg-[#F59E0B] opacity-75 group-hover:opacity-100 group-hover:scale-125 transition-all"></span>
                </div>
                <div class="text-2xl sm:text-2xl lg:text-[26px] font-extrabold text-[#18181B] tracking-tight font-serif-heading mb-1 leading-tight">
                  {{ stat.value }}
                </div>
              </div>
              <p class="text-xs text-[#6B7280] leading-snug mt-2">
                {{ stat.detail }}
              </p>
            </div>
          }
        </div>

      </div>
    </section>
  `
})
export class MetricsComponent {
  stats = PROFILE_DATA.stats;
}
