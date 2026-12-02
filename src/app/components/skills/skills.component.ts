import { Component, signal } from '@angular/core';
import { SKILL_CATEGORIES, SPECIALTIES_DATA, SpecialtyItem } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="specialty" class="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#F3EFE6] relative overflow-hidden">
      
      <!-- Subtle warm ambient background glow -->
      <div class="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/30 rounded-full blur-[110px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Two Column Asymmetrical Layout Matching "My Specialty" in Screenshot -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <!-- Left Column: 3 Stacked Specialty Cards matching the image (5 cols) -->
          <div class="lg:col-span-5 flex flex-col space-y-4">
            
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[#B45309] text-xs font-mono font-bold mb-2 shadow-xs self-start">
              <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
              Core Pillars
            </div>

            <!-- <p class="text-xs text-[#6B7280] font-mono mb-2 uppercase tracking-wider">
              Select a specialty to explore engineering capabilities:
            </p> -->

            @for (specialty of specialties; track specialty.id) {
              <button
                (click)="activeSpecialtyId.set(specialty.id)"
                class="w-full text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 flex items-center gap-4 cursor-pointer"
                [class.bg-[#F59E0B]]="activeSpecialtyId() === specialty.id"
                [class.text-white]="activeSpecialtyId() === specialty.id"
                [class.shadow-lg]="activeSpecialtyId() === specialty.id"
                [class.shadow-amber-500/25]="activeSpecialtyId() === specialty.id"
                [class.scale-[1.02]]="activeSpecialtyId() === specialty.id"
                [class.bg-[#FAF8F5]]="activeSpecialtyId() !== specialty.id"
                [class.border]="activeSpecialtyId() !== specialty.id"
                [class.border-[#F3EFE6]]="activeSpecialtyId() !== specialty.id"
                [class.hover:border-amber-300]="activeSpecialtyId() !== specialty.id"
                [class.hover:bg-amber-50/50]="activeSpecialtyId() !== specialty.id">
                
                <!-- Icon Box -->
                <div 
                  class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                  [class.bg-white/20]="activeSpecialtyId() === specialty.id"
                  [class.text-white]="activeSpecialtyId() === specialty.id"
                  [class.bg-white]="activeSpecialtyId() !== specialty.id"
                  [class.text-[#D97706]]="activeSpecialtyId() !== specialty.id"
                  [class.border]="activeSpecialtyId() !== specialty.id"
                  [class.border-[#E5E7EB]]="activeSpecialtyId() !== specialty.id">
                  <span class="w-5 h-5"><app-icon [name]="specialty.icon" /></span>
                </div>

                <!-- Title & Summary -->
                <div class="flex-1">
                  <h3 
                    class="text-base sm:text-lg font-extrabold tracking-tight"
                    [class.text-white]="activeSpecialtyId() === specialty.id"
                    [class.text-[#18181B]]="activeSpecialtyId() !== specialty.id">
                    {{ specialty.title }}
                  </h3>
                  <p 
                    class="text-xs mt-0.5"
                    [class.text-amber-100]="activeSpecialtyId() === specialty.id"
                    [class.text-[#6B7280]]="activeSpecialtyId() !== specialty.id">
                    {{ specialty.shortDesc }}
                  </p>
                </div>

                <!-- Active Indicator Arrow -->
                <span 
                  class="text-lg font-bold"
                  [class.text-white]="activeSpecialtyId() === specialty.id"
                  [class.text-[#9CA3AF]]="activeSpecialtyId() !== specialty.id">
                  →
                </span>
              </button>
            }

          </div>

          <!-- Right Column: "My Specialty" Heading, Narrative & Competencies (7 cols) -->
          <div class="lg:col-span-7 flex flex-col items-start lg:pl-6">
            
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] tracking-tight font-serif-heading mb-4">
              My Specialty
            </h2>

            <!-- Selected Specialty Deep-Dive -->
            @if (currentSpecialty(); as item) {
              <div class="w-full animate-in fade-in duration-300">
                
                <div class="text-xl font-bold text-[#D97706] mb-3 flex items-center gap-2 font-mono">
                  <span>{{ item.title }}</span>
                  <span class="text-amber-400">•</span>
                  <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-[#B45309] border border-amber-200">
                    Production Verified
                  </span>
                </div>

                <p class="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8 font-normal">
                  {{ item.details }}
                </p>

                <!-- Detailed Bullet Highlights -->
                <div class="space-y-3.5 mb-8 w-full">
                  <div class="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] font-bold">
                    Key Architectural Capabilities
                  </div>
                  @for (bullet of item.bullets; track bullet) {
                    <div class="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#F3EFE6] flex items-start gap-3">
                      <span class="w-5 h-5 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs shadow-xs">
                        ✓
                      </span>
                      <span class="text-sm font-medium text-[#18181B] leading-relaxed">
                        {{ bullet }}
                      </span>
                    </div>
                  }
                </div>

                <!-- Quick Action -->
                <div class="flex items-center gap-4">
                  <a
                    href="#contact"
                    class="btn-yellow px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2">
                    <span>Discuss Architecture</span>
                    <span>→</span>
                  </a>
                  <button
                    (click)="showFullMatrix.set(!showFullMatrix())"
                    class="btn-yellow-outline px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer">
                    <span>{{ showFullMatrix() ? 'Hide Skill Matrix' : 'View Full Skill Matrix' }}</span>
                    <span>{{ showFullMatrix() ? '↑' : '↓' }}</span>
                  </button>
                </div>

              </div>
            }

          </div>

        </div>

        <!-- Optional Expandable Technical Skill Matrix Grid -->
        @if (showFullMatrix()) {
          <div class="mt-16 pt-12 border-t border-[#F3EFE6] animate-in fade-in slide-in-from-top-4 duration-300">
            <div class="max-w-2xl mb-8">
              <h3 class="text-2xl font-extrabold text-[#18181B] tracking-tight font-serif-heading">
                Comprehensive Technical Matrix
              </h3>
              <p class="text-sm text-[#6B7280] mt-1">
                Detailed framework proficiencies, libraries, and architectural toolchains.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (category of skillCategories; track category.title) {
                <div class="premium-card rounded-2xl p-6 border border-[#E5E7EB] flex flex-col justify-between">
                  <div>
                    <h4 class="text-base font-bold text-[#18181B] mb-4 flex items-center gap-2">
                      <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                      {{ category.title }}
                    </h4>
                    <div class="flex flex-wrap gap-2">
                      @for (skill of category.skills; track skill.name) {
                        <span 
                          class="px-2.5 py-1 rounded-lg text-xs font-mono"
                          [class.bg-amber-50]="skill.highlight"
                          [class.text-[#B45309]]="skill.highlight"
                          [class.border]="skill.highlight"
                          [class.border-amber-200]="skill.highlight"
                          [class.font-bold]="skill.highlight"
                          [class.bg-[#F3F4F6]]="!skill.highlight"
                          [class.text-[#374151]]="!skill.highlight">
                          {{ skill.name }}
                        </span>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }

      </div>
    </section>
  `
})
export class SkillsComponent {
  specialties = SPECIALTIES_DATA;
  skillCategories = SKILL_CATEGORIES;

  // Default active is "understanding" (Communication, Understanding, Management)
  activeSpecialtyId = signal<string>('understanding');
  showFullMatrix = signal<boolean>(false);

  currentSpecialty = () => {
    return this.specialties.find(s => s.id === this.activeSpecialtyId()) || this.specialties[1];
  };
}
