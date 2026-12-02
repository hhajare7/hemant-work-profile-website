import { Component, computed, output, signal } from '@angular/core';
import { Project, PROJECTS_DATA } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="projects" class="py-10 sm:py-12 lg:py-14 bg-[#FCFBF8] border-b border-[#F3EFE6] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Header: Left = Heading, Right = Search Bar + Filter Tags -->
        <div class="flex flex-col xl:flex-row xl:items-end justify-between gap-5 mb-8">
          
          <!-- 1. Left Side: Heading & Badge -->
          <div class="shrink-0">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[#B45309] text-xs font-mono font-bold mb-2 shadow-xs">
              <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
              Featured Case Studies
            </div>
            
            <h2 class="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#18181B] tracking-tight font-serif-heading">
              My Projects
            </h2>
          </div>

          <!-- 1. Right Side: Search Input + Predefined Filter Tags -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full xl:w-auto">
            
            <!-- Search Bar -->
            <div class="relative w-full sm:w-64 md:w-72">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9CA3AF]">
                <span class="w-4 h-4"><app-icon name="search" /></span>
              </div>
              <input
                type="text"
                [value]="searchQuery()"
                (input)="onSearchInput($event)"
                placeholder="Search tools or tech..."
                class="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-[#E5E7EB] text-xs sm:text-sm text-[#18181B] placeholder-[#9CA3AF] focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 shadow-xs transition-all" />
              @if (searchQuery()) {
                <button
                  (click)="clearSearch()"
                  aria-label="Clear search"
                  class="absolute inset-y-0 right-0 pr-2.5 flex items-center text-[#9CA3AF] hover:text-[#18181B] transition-colors cursor-pointer">
                  <span class="w-3.5 h-3.5"><app-icon name="close" /></span>
                </button>
              }
            </div>

            <!-- Predefined Category Filter Tags -->
            <div class="flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-[#E5E7EB] shadow-xs shrink-0">
              <button
                (click)="setFilter('all')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                [class.bg-[#F59E0B]]="activeFilter() === 'all'"
                [class.text-white]="activeFilter() === 'all'"
                [class.shadow-xs]="activeFilter() === 'all'"
                [class.text-[#4B5563]]="activeFilter() !== 'all'"
                [class.hover:text-[#18181B]]="activeFilter() !== 'all'">
                All ({{ allProjects.length }})
              </button>

              <button
                (click)="setFilter('enterprise')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                [class.bg-[#F59E0B]]="activeFilter() === 'enterprise'"
                [class.text-white]="activeFilter() === 'enterprise'"
                [class.shadow-xs]="activeFilter() === 'enterprise'"
                [class.text-[#4B5563]]="activeFilter() !== 'enterprise'"
                [class.hover:text-[#18181B]]="activeFilter() !== 'enterprise'">
                Live / Client ({{ getCount('enterprise') }})
              </button>

              <button
                (click)="setFilter('angular')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                [class.bg-[#F59E0B]]="activeFilter() === 'angular'"
                [class.text-white]="activeFilter() === 'angular'"
                [class.shadow-xs]="activeFilter() === 'angular'"
                [class.text-[#4B5563]]="activeFilter() !== 'angular'"
                [class.hover:text-[#18181B]]="activeFilter() !== 'angular'">
                Angular ({{ getCount('angular') }})
              </button>

              <button
                (click)="setFilter('fullstack')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                [class.bg-[#F59E0B]]="activeFilter() === 'fullstack'"
                [class.text-white]="activeFilter() === 'fullstack'"
                [class.shadow-xs]="activeFilter() === 'fullstack'"
                [class.text-[#4B5563]]="activeFilter() !== 'fullstack'"
                [class.hover:text-[#18181B]]="activeFilter() !== 'fullstack'">
                Fullstack ({{ getCount('fullstack') }})
              </button>

              <button
                (click)="setFilter('react')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                [class.bg-[#F59E0B]]="activeFilter() === 'react'"
                [class.text-white]="activeFilter() === 'react'"
                [class.shadow-xs]="activeFilter() === 'react'"
                [class.text-[#4B5563]]="activeFilter() !== 'react'"
                [class.hover:text-[#18181B]]="activeFilter() !== 'react'">
                React ({{ getCount('react') }})
              </button>

              <button
                (click)="setFilter('javascript')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                [class.bg-[#F59E0B]]="activeFilter() === 'javascript'"
                [class.text-white]="activeFilter() === 'javascript'"
                [class.shadow-xs]="activeFilter() === 'javascript'"
                [class.text-[#4B5563]]="activeFilter() !== 'javascript'"
                [class.hover:text-[#18181B]]="activeFilter() !== 'javascript'">
                JavaScript ({{ getCount('javascript') }})
              </button>
            </div>

          </div>

        </div>

        <!-- Empty search results state -->
        @if (filteredProjects().length === 0) {
          <div class="py-12 px-6 rounded-3xl bg-white border border-[#E5E7EB] text-center my-4">
            <div class="w-12 h-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center mx-auto mb-3 shadow-2xs">
              <span class="w-6 h-6"><app-icon name="search" /></span>
            </div>
            <h3 class="text-base font-extrabold text-[#18181B] mb-1 font-serif-heading">No matching projects found</h3>
            <p class="text-xs text-[#6B7280] mb-4">No projects matched "{{ searchQuery() }}". Try searching for "Angular", "React", "PrimeNG", or "TypeScript".</p>
            <button
              (click)="clearSearch()"
              class="px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-xs transition-colors cursor-pointer shadow-xs">
              Clear Search
            </button>
          </div>
        }

        <!-- 3 Cards Layout (Single row on desktop with generous height & visibility) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          @for (project of displayedProjects(); track project.id) {
            
            <div 
              class="premium-card rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between border border-[#E5E7EB] hover:border-amber-400 hover:shadow-xl transition-all duration-300 group cursor-pointer bg-white"
              (click)="openModal.emit(project)">
              
              <div>
                <!-- Mockup Preview Image with generous height (h-40 sm:h-44) & subtle depth blur -->
                <div class="relative h-40 sm:h-44 w-full overflow-hidden bg-slate-900 border-b border-[#F3EFE6]">
                  <img
                    [src]="project.image"
                    [alt]="project.title"
                    class="w-full h-full object-cover object-center filter blur-[1.2px] brightness-[0.88] scale-[1.03] group-hover:blur-none group-hover:brightness-100 group-hover:scale-105 transition-all duration-500"
                    loading="lazy" />

                  <!-- Soft dark gradient overlay for optimal pill contrast -->
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-slate-950/15 to-slate-950/35 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>

                  <!-- Category Section Title Pill (Top Left) -->
                  <div class="absolute top-3 left-3 z-10">
                    <span class="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-950/85 text-amber-300 backdrop-blur-md border border-white/20 shadow-md">
                      {{ project.category === 'enterprise' ? 'Enterprise' : project.category === 'angular' ? 'Angular' : project.category === 'react' ? 'React' : project.category === 'fullstack' ? 'Fullstack' : 'JavaScript' }}
                    </span>
                  </div>

                  <!-- Project Scope Status Badge (Top Right) -->
                  <div class="absolute top-3 right-3 z-10">
                    @if (project.projectScope === 'live') {
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-950/85 text-emerald-300 backdrop-blur-md border border-emerald-500/40 shadow-md">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34D399] animate-pulse"></span>
                        <span>Live Production</span>
                      </span>
                    } @else {
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-950/85 text-violet-200 backdrop-blur-md border border-violet-500/40 shadow-md">
                        <span class="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_6px_#A78BFA]"></span>
                        <span>GitHub Repo</span>
                      </span>
                    }
                  </div>
                </div>

                <!-- Content Area: Title (2 rows), Description, and Tech Pills (3 rows) -->
                <div class="p-5 sm:p-6">
                  
                  <!-- 3. Project Name: Full Title with increased font size & predefined 2 rows -->
                  <h3 class="text-lg sm:text-xl lg:text-[21px] font-extrabold text-[#18181B] group-hover:text-[#D97706] transition-colors font-serif-heading line-clamp-2 h-14 sm:h-16 flex items-center leading-snug">
                    {{ project.title }}
                  </h3>

                  <!-- b. Small Description -->
                  <p class="text-[#4B5563] text-xs sm:text-sm leading-relaxed line-clamp-2 mt-2">
                    {{ project.summary }}
                  </p>

                  <!-- 2. Technologies & Tools: 3 rows for all tool visibility, only show +N if no more space (> 8) -->
                  <div class="mt-4 pt-3.5 border-t border-[#F3EFE6]">
                    <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                      Technologies &amp; Tools:
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 min-h-[5.25rem] content-start">
                      @for (tech of project.techStack.slice(0, 8); track tech) {
                        <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-amber-50 text-[#B45309] border border-amber-200/80 shadow-2xs">
                          {{ tech }}
                        </span>
                      }
                      @if (project.techStack.length > 8) {
                        <span 
                          class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-bold text-[#6B7280] bg-slate-100 border border-slate-200 shadow-2xs cursor-default"
                          [title]="project.techStack.slice(8).join(', ')">
                          +{{ project.techStack.length - 8 }}
                        </span>
                      }
                    </div>
                  </div>

                </div>
              </div>

              <!-- d. Technical Deep Dive Footer -->
              <div class="px-5 sm:px-6 py-3 border-t border-[#F3EFE6] bg-[#FAF8F5] flex items-center justify-between group-hover:bg-amber-50/60 transition-colors">
                <span class="text-xs font-bold text-[#D97706] group-hover:text-[#B45309] flex items-center gap-1.5 font-mono uppercase tracking-wider">
                  <span>Technical Deep Dive</span>
                  <span class="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <div class="flex items-center gap-2">
                  @if (project.githubUrl) {
                    <a
                      [href]="project.githubUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      (click)="$event.stopPropagation()"
                      class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-bold text-slate-700 hover:text-amber-800 bg-white hover:bg-amber-100/70 border border-[#E5E7EB] hover:border-amber-300 transition-all shadow-2xs"
                      title="Open GitHub Repository">
                      <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="github" /></span>
                      <span class="hidden sm:inline">Repo</span>
                    </a>
                  }
                  <span class="w-6 h-6 rounded-full bg-white border border-[#E5E7EB] group-hover:bg-[#F59E0B] group-hover:text-white group-hover:border-[#F59E0B] transition-all flex items-center justify-center text-[#6B7280] shadow-2xs">
                    <span class="w-3 h-3 flex items-center justify-center"><app-icon name="external" /></span>
                  </span>
                </div>
              </div>

            </div>
          }
        </div>

        <!-- Section Bottom Bar: Paginator (Always visible immediately below cards) -->
        @if (filteredProjects().length > 0) {
          <div class="mt-6 pt-4 border-t border-[#F3EFE6] flex flex-wrap items-center justify-between gap-3">
            
            <!-- Projects counter & dots -->
            <div class="flex items-center gap-3">
              <span class="text-xs font-mono font-medium text-[#6B7280]">
                Showing <span class="font-bold text-[#18181B]">{{ startIndex() + 1 }}–{{ endIndex() }}</span> of <span class="font-bold text-[#18181B]">{{ filteredProjects().length }}</span> projects
              </span>

              @if (totalPages() > 1) {
                <div class="flex items-center gap-1.5 ml-2">
                  @for (p of pageNumbers(); track p) {
                    <button
                      (click)="goToPage(p)"
                      [attr.aria-label]="'Go to page ' + (p + 1)"
                      class="h-2 rounded-full transition-all cursor-pointer"
                      [class.w-6]="currentPage() === p"
                      [class.bg-[#F59E0B]]="currentPage() === p"
                      [class.w-2]="currentPage() !== p"
                      [class.bg-slate-300]="currentPage() !== p"
                      [class.hover:bg-slate-400]="currentPage() !== p">
                    </button>
                  }
                </div>
              }
            </div>

            <!-- Moving Left to Right Navigation Controls -->
            <div class="flex items-center gap-2">
              <button
                (click)="prevPage()"
                [disabled]="currentPage() === 0"
                aria-label="Previous Projects"
                title="Previous Projects (Move Left)"
                class="h-9 px-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-amber-400 hover:bg-amber-50 text-[#18181B] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-1.5 font-mono text-xs font-bold shadow-xs cursor-pointer">
                <span>←</span>
                <span>Previous</span>
              </button>

              <span class="text-xs font-mono font-bold px-2 text-[#4B5563]">
                Page {{ currentPage() + 1 }} of {{ totalPages() }}
              </span>

              <button
                (click)="nextPage()"
                [disabled]="currentPage() >= totalPages() - 1"
                aria-label="Next Projects"
                title="Next Projects (Move Right)"
                class="h-9 px-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-amber-400 hover:bg-amber-50 text-[#18181B] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-1.5 font-mono text-xs font-bold shadow-xs cursor-pointer">
                <span>Next</span>
                <span>→</span>
              </button>
            </div>

          </div>
        }

      </div>
    </section>
  `
})
export class ProjectsComponent {
  openModal = output<Project>();

  pageSize = 3;
  currentPage = signal(0);
  searchQuery = signal('');
  activeFilter = signal<'all' | 'enterprise' | 'angular' | 'fullstack' | 'react' | 'javascript'>('all');
  allProjects = PROJECTS_DATA;

  filteredProjects = computed(() => {
    const f = this.activeFilter();
    const q = this.searchQuery().trim().toLowerCase();

    return this.allProjects.filter(p => {
      // Category match
      let matchesFilter = true;
      if (f === 'enterprise') {
        matchesFilter = p.projectScope === 'live' || p.category === 'enterprise';
      } else if (f !== 'all') {
        matchesFilter = p.category === f;
      }
      if (!matchesFilter) return false;

      // Search query match across tools, technologies, title, summary
      if (!q) return true;
      const titleMatch = p.title.toLowerCase().includes(q);
      const summaryMatch = p.summary.toLowerCase().includes(q);
      const techMatch = p.techStack.some(t => t.toLowerCase().includes(q));
      const roleMatch = p.role.toLowerCase().includes(q);
      const categoryMatch = p.category.toLowerCase().includes(q);

      return titleMatch || summaryMatch || techMatch || roleMatch || categoryMatch;
    });
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredProjects().length / this.pageSize)));

  pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i));

  displayedProjects = computed(() => {
    const start = this.currentPage() * this.pageSize;
    return this.filteredProjects().slice(start, start + this.pageSize);
  });

  startIndex = computed(() => (this.filteredProjects().length === 0 ? 0 : this.currentPage() * this.pageSize));
  endIndex = computed(() => Math.min(this.startIndex() + this.pageSize, this.filteredProjects().length));

  getCount(cat: 'enterprise' | 'angular' | 'fullstack' | 'react' | 'javascript'): number {
    if (cat === 'enterprise') {
      return this.allProjects.filter(p => p.projectScope === 'live' || p.category === 'enterprise').length;
    }
    return this.allProjects.filter(p => p.category === cat).length;
  }

  setFilter(filter: 'all' | 'enterprise' | 'angular' | 'fullstack' | 'react' | 'javascript'): void {
    this.activeFilter.set(filter);
    this.currentPage.set(0);
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
    this.currentPage.set(0);
  }

  clearSearch(): void {
    this.searchQuery.set('');
    this.currentPage.set(0);
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages() - 1) {
      this.currentPage.update(p => p + 1);
    } else {
      this.currentPage.set(0);
    }
  }

  prevPage(): void {
    if (this.currentPage() > 0) {
      this.currentPage.update(p => p - 1);
    } else {
      this.currentPage.set(this.totalPages() - 1);
    }
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages()) {
      this.currentPage.set(page);
    }
  }
}
