import { Component, input, output } from '@angular/core';
import { Project } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (project(); as p) {
      <div 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto backdrop-blur-md bg-slate-900/50 animate-in fade-in duration-200"
        (click)="onBackdropClick($event)">
        
        <div 
          class="relative w-full max-w-3xl bg-white border border-[#E5E7EB] rounded-3xl shadow-2xl shadow-amber-950/20 overflow-hidden my-8"
          (click)="$event.stopPropagation()">
          
          <!-- Top Accent Line -->
          <div class="h-1.5 w-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B]"></div>

          <!-- Header Bar -->
          <div class="px-6 sm:px-8 py-5 border-b border-[#F3EFE6] flex items-center justify-between bg-[#FAF8F5]">
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-50 text-[#B45309] border border-amber-200/80">
                {{ p.clientOrContext }}
              </span>
              <span class="text-xs text-[#6B7280] font-mono font-medium">{{ p.period }}</span>
            </div>

            <button 
              (click)="close.emit()"
              class="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-700 hover:text-black flex items-center justify-center transition-colors cursor-pointer">
              <span class="w-4 h-4 flex"><app-icon name="close" /></span>
            </button>
          </div>

          <!-- Content Body -->
          <div class="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            
            <!-- Title & Role -->
            <div>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-[#18181B] mb-2 font-serif-heading">
                {{ p.title }}
              </h3>
              <p class="text-sm font-semibold text-[#4B5563] flex items-center gap-2 font-mono">
                <span class="text-[#D97706] font-bold">Role:</span> {{ p.role }}
              </p>
            </div>

            <!-- Summary -->
            <p class="text-[#374151] text-sm sm:text-base leading-relaxed bg-[#FAF8F5] p-4 rounded-2xl border border-[#F3EFE6]">
              {{ p.summary }}
            </p>

            <!-- Metrics Grid -->
            <div>
              <h4 class="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3 font-bold">
                Quantifiable Impact &amp; Benchmarks
              </h4>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                @for (m of p.metrics; track m.label) {
                  <div class="p-3.5 rounded-xl bg-white border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
                    <span class="text-xs text-[#6B7280] font-mono font-medium">{{ m.label }}</span>
                    <span class="text-lg font-bold font-mono mt-1 text-[#D97706]">{{ m.value }}</span>
                  </div>
                }
              </div>
            </div>

            <!-- Architectural Highlights -->
            <div>
              <h4 class="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3 font-bold flex items-center gap-2">
                <span class="w-3.5 h-3.5 text-[#D97706]"><app-icon name="layers" /></span>
                Architectural Breakdown &amp; Engineering Implementation
              </h4>
              <ul class="space-y-3">
                @for (arch of p.architecturalHighlights; track arch) {
                  <li class="flex items-start gap-3 text-sm text-[#374151]">
                    <span class="w-5 h-5 rounded-full bg-amber-50 text-[#D97706] border border-amber-200 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      <span class="w-3 h-3 flex"><app-icon name="check" /></span>
                    </span>
                    <span class="leading-relaxed">{{ arch }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Key Wins -->
            <div>
              <h4 class="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3 font-bold flex items-center gap-2">
                <span class="w-3.5 h-3.5 text-emerald-600"><app-icon name="check" /></span>
                Delivered Engineering Outcomes
              </h4>
              <ul class="space-y-2.5">
                @for (win of p.keyWins; track win) {
                  <li class="flex items-start gap-3 text-sm text-[#4B5563]">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-2"></span>
                    <span class="leading-relaxed">{{ win }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Tech Stack Tags -->
            <div>
              <h4 class="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3 font-bold">
                Technologies &amp; Tools
              </h4>
              <div class="flex flex-wrap gap-2">
                @for (tech of p.techStack; track tech) {
                  <span class="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]">
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

          </div>

          <!-- Footer Actions -->
          <div class="px-6 sm:px-8 py-4 border-t border-[#F3EFE6] flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F5]">
            <div class="flex items-center gap-2">
              @if (p.projectScope === 'live') {
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-amber-100 text-[#92400E]">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  Live Client Architecture
                </span>
              } @else {
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-violet-100 text-violet-800">
                  <span class="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                  Personal Project
                </span>
              }
            </div>

            <div class="flex items-center gap-2.5">
              @if (p.githubUrl) {
                <a
                  [href]="p.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#18181B] bg-white hover:bg-slate-50 border border-[#E5E7EB] transition-colors shadow-xs">
                  <span class="w-3.5 h-3.5"><app-icon name="github" /></span>
                  GitHub Repo
                </a>
              }
              @if (p.liveUrl) {
                <a
                  [href]="p.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#F59E0B] hover:bg-[#D97706] transition-colors shadow-xs">
                  <span class="w-3.5 h-3.5"><app-icon name="external" /></span>
                  Live Demo
                </a>
              }
              <button
                (click)="close.emit()"
                class="px-4 py-2 rounded-xl text-xs font-bold text-[#4B5563] hover:text-[#18181B] bg-white hover:bg-slate-100 border border-[#E5E7EB] transition-colors cursor-pointer shadow-xs">
                Close
              </button>
            </div>
          </div>

        </div>

      </div>
    }
  `
})
export class ProjectModalComponent {
  project = input<Project | null>(null);
  close = output<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
