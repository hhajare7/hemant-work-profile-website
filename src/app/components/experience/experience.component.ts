import { Component } from '@angular/core';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="experience" class="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#F3EFE6] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Header matching "My Experience" from mockup -->
        <div class="max-w-3xl mb-14">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[#B45309] text-xs font-mono font-bold mb-3 shadow-xs">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
            Career Track Record
          </div>
          
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] tracking-tight font-serif-heading">
            My Experience
          </h2>
          
          <p class="text-[#4B5563] text-base sm:text-lg mt-2.5 leading-relaxed font-normal">
            Nearly 4 years of continuous technical growth delivering enterprise frontend software, AI voice platforms, and client portals.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <!-- Experience Column (8 cols) -->
          <div class="lg:col-span-8 space-y-8">
            <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9CA3AF] font-bold">
              <span class="w-4 h-4 text-[#D97706]"><app-icon name="briefcase" /></span>
              Professional Positions &amp; Client Deputations
            </div>

            @for (exp of experiences; track exp.company) {
              <div class="premium-card rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] relative">
                
                <!-- Company Header Row -->
                <div class="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 class="text-2xl font-extrabold text-[#18181B] tracking-tight font-serif-heading">
                      {{ exp.role }}
                    </h3>
                    <div class="text-base font-bold text-[#D97706] mt-1 flex items-center gap-2 font-mono">
                      <span>{{ exp.company }}</span>
                      <span class="text-slate-300">•</span>
                      <span class="text-xs text-[#6B7280] font-normal">{{ exp.location }}</span>
                    </div>
                  </div>

                  <span class="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold bg-amber-50 text-[#B45309] border border-amber-200/80">
                    {{ exp.period }}
                  </span>
                </div>

                <!-- Key Client Engagements Badge -->
                <div class="mb-4 p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-center gap-3">
                  <span class="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shrink-0"></span>
                  <span class="text-xs font-mono font-bold text-[#92400E]">
                    Key Client Engagements: MADINA APPS (Multi-Tenant SaaS) • Pradhi AI (Voice AI Analytics Deputation)
                  </span>
                </div>

                <!-- Summary -->
                <p class="text-[#374151] text-sm sm:text-base leading-relaxed mb-6 bg-[#FAF8F5] p-4 rounded-2xl border border-[#F3EFE6]">
                  {{ exp.summary }}
                </p>

                <!-- Detailed Bullet Wins -->
                <div class="space-y-3 mb-6">
                  <div class="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] font-bold mb-2">
                    Key Deliverables &amp; Architectural Wins
                  </div>
                  @for (bullet of exp.highlights; track bullet) {
                    <div class="flex items-start gap-3 text-xs sm:text-sm text-[#4B5563]">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0 mt-2"></span>
                      <span class="leading-relaxed">{{ bullet }}</span>
                    </div>
                  }
                </div>

                <!-- Technologies Tag Strip -->
                <div class="pt-6 border-t border-[#F3EFE6]">
                  <div class="text-xs font-mono text-[#9CA3AF] font-semibold mb-2">Technologies &amp; Libraries:</div>
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of exp.techUsed; track tech) {
                      <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-[#F3F4F6] text-[#374151]">
                        {{ tech }}
                      </span>
                    }
                  </div>
                </div>

              </div>
            }
          </div>

          <!-- Education & Credentials (4 cols) -->
          <div class="lg:col-span-4 space-y-6">
            <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9CA3AF] font-bold">
              <span class="w-4 h-4 text-[#D97706]"><app-icon name="academic" /></span>
              Formal Education
            </div>

            <!-- Education Card -->
            <div class="premium-card rounded-3xl p-6 sm:p-7 border border-[#E5E7EB]">
              <div class="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#D97706] mb-4 shadow-xs">
                <span class="w-6 h-6"><app-icon name="academic" /></span>
              </div>

              <h4 class="text-xl font-bold text-[#18181B] tracking-tight font-serif-heading mb-1">
                {{ education.degree }}
              </h4>

              <div class="text-sm font-semibold text-[#374151] mb-2 font-mono">
                {{ education.institution }}
              </div>

              <div class="text-xs font-mono text-[#6B7280] mb-4">
                {{ education.location }}
              </div>

              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[#B45309] text-xs font-mono font-bold mb-4">
                <span>Aggregate:</span>
                <span class="text-[#D97706] font-extrabold">{{ education.aggregate }}</span>
              </div>

              <p class="text-xs text-[#4B5563] leading-relaxed border-t border-[#F3EFE6] pt-4 font-normal">
                {{ education.highlights }}
              </p>
            </div>

            <!-- Production Verified Note -->
            <div class="p-6 rounded-3xl bg-white border border-[#E5E7EB] shadow-xs">
              <div class="flex items-center gap-2 text-xs font-mono font-bold text-[#B45309] mb-2">
                <span class="w-4 h-4 text-[#F59E0B]"><app-icon name="shield" /></span>
                Production Verified Code
              </div>
              <p class="text-xs text-[#4B5563] leading-relaxed font-normal">
                All client projects, tenant modernizations, and technical metrics listed on this site represent direct, hands-on production code delivered during employment and client deputations.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  `
})
export class ExperienceComponent {
  experiences = EXPERIENCE_DATA;
  education = EDUCATION_DATA;
}
