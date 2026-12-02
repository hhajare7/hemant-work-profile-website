import { Component, output, signal } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { PROFILE_DATA } from '../../data/portfolio-data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [IconComponent],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      
      <!-- Top vibrant yellow decorative accent line -->
      <div class="h-1.5 w-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B]"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        <!-- Brand Wordmark matching 'Niko' from reference -->
        <a href="#overview" class="flex items-center gap-2 group focus:outline-none rounded-xl p-1">
          <span class="font-serif-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#D97706] group-hover:text-[#F59E0B] transition-colors">
            Hemant
            <!-- <span class="text-[#F59E0B]">.</span> -->
          </span>
          <!-- <span class="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-50 text-[#B45309] border border-amber-200/80">
            Angular 21 Specialist
          </span> -->
        </a>

        <!-- Desktop Navigation matching image -->
        <nav class="hidden md:flex items-center gap-2 lg:gap-3" aria-label="Main Navigation">
          <a href="#overview" class="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#4B5563] hover:text-[#18181B] hover:bg-amber-50/60 transition-all">Home</a>
          <a href="#about" class="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#4B5563] hover:text-[#18181B] hover:bg-amber-50/60 transition-all">About Me</a>
          <a href="#projects" class="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#4B5563] hover:text-[#18181B] hover:bg-amber-50/60 transition-all">Projects</a>
          <a href="#specialty" class="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#4B5563] hover:text-[#18181B] hover:bg-amber-50/60 transition-all">Specialties</a>
          <a href="#experience" class="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#4B5563] hover:text-[#18181B] hover:bg-amber-50/60 transition-all">Experience</a>
          <a href="#contact" class="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#4B5563] hover:text-[#18181B] hover:bg-amber-50/60 transition-all">Contact</a>
        </nav>

        <!-- Right Quick CTAs matching reference ('Hire Me' bright yellow button) -->
        <div class="hidden sm:flex items-center gap-3">
          <a
            href="Hemant_Hajare_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="px-4 py-2.5 rounded-xl text-xs font-bold text-[#18181B] bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 transition-all flex items-center gap-2 cursor-pointer shadow-xs">
            <span class="w-3.5 h-3.5 text-[#D97706]"><app-icon name="printer" /></span>
            <span>Resume (PDF)</span>
          </a>

          <a
            href="#contact"
            class="btn-yellow px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 cursor-pointer shadow-sm">
            <span>Hire Me</span>
            <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="mail" /></span>
          </a>
        </div>

        <!-- Mobile Menu Trigger -->
        <div class="flex items-center gap-2 md:hidden">
          <a
            href="#contact"
            class="btn-yellow px-4 py-2 rounded-xl text-xs font-bold">
            Hire Me
          </a>
          
          <button
            (click)="toggleMobileMenu()"
            aria-label="Toggle Navigation Menu"
            class="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 shadow-xs focus:outline-none">
            <div class="w-5 h-4 flex flex-col justify-between">
              <span class="w-full h-0.5 bg-current rounded-full transition-transform" [class.rotate-45]="isMenuOpen()" [class.translate-y-1.5]="isMenuOpen()"></span>
              <span class="w-full h-0.5 bg-current rounded-full transition-opacity" [class.opacity-0]="isMenuOpen()"></span>
              <span class="w-full h-0.5 bg-current rounded-full transition-transform" [class.-rotate-45]="isMenuOpen()" [class.-translate-y-2]="isMenuOpen()"></span>
            </div>
          </button>
        </div>

      </div>

      <!-- Mobile Dropdown -->
      @if (isMenuOpen()) {
        <div class="md:hidden border-t border-slate-200/90 bg-white/98 backdrop-blur-2xl px-6 py-6 space-y-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div class="flex flex-col space-y-1">
            <a (click)="closeMenu()" href="#overview" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-slate-900">Home</a>
            <a (click)="closeMenu()" href="#about" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-slate-900">About Me</a>
            <a (click)="closeMenu()" href="#projects" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-slate-900">Projects</a>
            <a (click)="closeMenu()" href="#specialty" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-slate-900">Specialties</a>
            <a (click)="closeMenu()" href="#experience" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-slate-900">Experience</a>
            <a (click)="closeMenu()" href="#contact" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-slate-900">Contact Me</a>
          </div>

          <div class="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <a
              href="Hemant_Hajare_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              (click)="closeMenu()"
              class="w-full py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center gap-2">
              <span class="w-3.5 h-3.5 text-amber-600"><app-icon name="printer" /></span>
              Open Resume (PDF)
            </a>
            <a
              href="Hemant_Hajare_Resume.pdf"
              download="Hemant_Hajare_Resume.pdf"
              class="btn-yellow w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm">
              <span class="w-3.5 h-3.5"><app-icon name="download" /></span>
              Download Resume (PDF)
            </a>
          </div>
        </div>
      }
    </header>
  `
})
export class HeaderComponent {
  isMenuOpen = signal(false);
  profile = PROFILE_DATA;

  toggleMobileMenu(): void {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
