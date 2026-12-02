import { Component, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { PROFILE_DATA } from '../../data/portfolio-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="overview" class="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#FCFBF8] to-white border-b border-[#F3EFE6]">
      
      <!-- Subtle Decorative Background Warm Gradients -->
      <div class="absolute top-16 right-1/4 w-[500px] h-[350px] bg-amber-100/40 rounded-full blur-[120px] pointer-events-none"></div>
      <div class="absolute top-48 left-10 w-80 h-80 bg-yellow-100/50 rounded-full blur-[100px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Two Column Asymmetrical Layout Matching Screenshot -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          <!-- Left Column: Cutout Portrait Photo of Developer (5 cols) -->
          <div class="lg:col-span-5 flex justify-center lg:justify-start order-2 lg:order-1">
            <div class="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none">
              
              <!-- Soft Warm Aura Backdrop -->
              <div class="absolute -inset-4 bg-gradient-to-tr from-amber-300/30 via-yellow-200/40 to-transparent rounded-[36px] blur-xl"></div>
              
              <!-- Portrait Frame -->
              <div class="relative rounded-[32px] overflow-hidden border-2 border-[#F3EFE6] shadow-2xl shadow-amber-900/10 bg-[#FAF8F5]">
                <img
                  src="images/hemant-portrait.jpg"
                  alt="Hemant Hajare - Frontend Engineer & Angular Specialist"
                  class="w-full h-[430px] sm:h-[480px] lg:h-[530px] object-cover object-[center_36%] hover:scale-102 transition-transform duration-500"
                  fetchpriority="high" />

                <!-- Floating Experience Badge on Portrait -->
                <div class="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-amber-100 shadow-md flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-extrabold text-sm font-mono shadow-xs">
                      4Y
                    </div>
                    <div>
                      <div class="text-xs font-bold text-[#18181B]">Enterprise Frontend</div>
                      <div class="text-[11px] font-mono text-[#D97706]">Angular • RxJS • NgRx</div>
                    </div>
                  </div>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>

            </div>
          </div>

          <!-- Right Column: Headline, Bio & Primary CTAs (7 cols) -->
          <div class="lg:col-span-7 flex flex-col items-start order-1 lg:order-2">
            
            <!-- Recruiter Status Pill -->
            <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-[#B45309] text-xs font-mono font-medium tracking-wide mb-6 shadow-xs">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]"></span>
              </span>
              {{ profile.badge }}
            </div>

            <!-- Main Headline matching "Hello ! I am John Smith" -->
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#18181B] mb-3 leading-[1.12] font-serif-heading">
              Hello ! I am <span class="text-[#18181B]">{{ profile.name }}</span>
            </h1>

            <!-- Subtitle in bright warm yellow matching "UX/UI Designer" -->
            <div class="text-xl sm:text-2xl font-bold text-[#D97706] mb-3 flex flex-wrap items-center gap-2 font-mono">
              <span>Software Engineer</span>
              <span class="text-[#F59E0B]">•</span>
              <span>Frontend Specialist</span>
            </div>

            <!-- Core Tech Stack Pills -->
            <div class="flex flex-wrap items-center gap-2 mb-6">
              <span class="text-[11px] font-mono font-bold text-[#9CA3AF] uppercase tracking-wider mr-1">Core Tech:</span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-red-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#E0234E]"></span>
                Angular 14+
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-cyan-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#06B6D4]"></span>
                React
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-sky-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#3178C6]"></span>
                TypeScript
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-indigo-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#6366F1]"></span>
                Javascript
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-pink-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#D81B60]"></span>
                RxJS & Signals
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-purple-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#7C3AED]"></span>
                NgRx State
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-indigo-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#6366F1]"></span>
                Angular Material
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-blue-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#0284C7]"></span>
                PrimeNG
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] text-xs font-mono font-semibold shadow-2xs hover:border-teal-300 transition-colors">
                <span class="w-2 h-2 rounded-full bg-[#14B8A6]"></span>
                Tailwind CSS
              </span>
            </div>

            <!-- Narrative Bio Text (Option 3: Product-Minded & Full Lifecycle Leadership) -->
            <div class="space-y-4 text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8 max-w-2xl font-normal">
              <p>
                Bridging design precision and robust engineering to deliver production-grade enterprise web applications with Angular, TypeScript, and modern web tooling.
              </p>
              <p>
                Experienced in leading frontend architecture initiatives, streamlining complex business workflows, and collaborating with cross-functional teams to build intuitive, high-impact digital products.
              </p>
            </div>

            <!-- Action Buttons Group (Resume + LinkedIn + GitHub in clean cohesive alignment) -->
            <div class="flex flex-wrap items-center gap-3 mb-8 w-full sm:w-auto">
              <!-- Primary: Open Resume -->
              <a
                href="Hemant_Hajare_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-yellow px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-101">
                <span>Open Resume (PDF)</span>
                <span class="w-3.5 h-3.5 flex"><app-icon name="external" /></span>
              </a>

              <!-- Secondary: Download Resume -->
              <a
                href="Hemant_Hajare_Resume.pdf"
                download="Hemant_Hajare_Resume.pdf"
                class="btn-yellow-outline px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all hover:scale-101">
                <span>Download PDF</span>
                <span class="w-3.5 h-3.5  flex text-[#D97706]"><app-icon name="download" /></span>
              </a>

              <!-- LinkedIn Profile Button -->
              <a
                [href]="profile.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#0A66C2] text-[#18181B] hover:text-[#0A66C2] text-xs font-mono font-semibold flex items-center gap-2 shadow-2xs hover:shadow-md transition-all group cursor-pointer hover:scale-101">
                <span class="w-4 h-4 text-[#0A66C2] flex items-center justify-center shrink-0">
                  <app-icon name="linkedin" />
                </span>
                <span>LinkedIn</span>
                <span class="w-3 h-3 flex text-stone-400 group-hover:text-[#0A66C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <app-icon name="external" />
                </span>
              </a>

              <!-- GitHub Profile Button -->
              <a
                [href]="profile.github"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] hover:border-slate-900 text-[#18181B] hover:text-slate-900 text-xs font-mono font-semibold flex items-center gap-2 shadow-2xs hover:shadow-md transition-all group cursor-pointer hover:scale-101">
                <span class="w-4 h-4 text-slate-800 flex items-center justify-center shrink-0">
                  <app-icon name="github" />
                </span>
                <span>GitHub</span>
                <span class="w-3 h-3 flex text-stone-400 group-hover:text-slate-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <app-icon name="external" />
                </span>
              </a>
            </div>

            <!-- Flexible Engagement Chips -->
            <div class="flex flex-wrap items-center gap-2 mb-6">
              <span class="text-[11px] font-mono font-bold text-[#9CA3AF] uppercase tracking-wider">Engagement:</span>
              <a href="#engagement" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/80 hover:bg-emerald-100 transition-colors text-[11px] font-semibold">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Full-Time Senior Roles</span>
              </a>
              <a href="#engagement" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/80 hover:bg-amber-100 transition-colors text-[11px] font-semibold">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                <span>Contract & C2H</span>
              </a>
              <a href="#engagement" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200/80 hover:bg-sky-100 transition-colors text-[11px] font-semibold">
                <span class="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                <span>Projects & Freelance</span>
              </a>
            </div>

            <!-- Fast Connect Strip with refined small icon sizes -->
            <div class="w-full pt-6 border-t border-[#F3EFE6] flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-[#4B5563]">
              
              <!-- Email -->
              <div class="flex items-center gap-2 group">
                <div class="w-7 h-7 rounded-lg bg-amber-100/80 border border-amber-200 text-[#D97706] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                  <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="mail" /></span>
                </div>
                <a [href]="'mailto:' + profile.email" class="hover:text-[#18181B] font-mono font-medium transition-colors">
                  {{ profile.email }}
                </a>
                <button
                  (click)="copyValue(profile.email, 'Email address')"
                  aria-label="Copy Email"
                  title="Copy Email"
                  class="w-5 h-5 rounded hover:bg-amber-100 text-slate-400 hover:text-[#D97706] transition-colors inline-flex items-center justify-center cursor-pointer">
                  <span class="w-3 h-3 flex items-center justify-center"><app-icon name="copy" /></span>
                </button>
              </div>

              <!-- Phone (Mobile) -->
              <div class="flex items-center gap-2 group">
                <div class="w-7 h-7 rounded-lg bg-amber-100/80 border border-amber-200 text-[#D97706] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                  <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="mobile" /></span>
                </div>
                <a [href]="'tel:' + profile.phoneTel" class="hover:text-[#18181B] font-mono font-medium transition-colors">
                  {{ profile.phone }}
                </a>
                <button
                  (click)="copyValue(profile.phone, 'Primary phone number')"
                  aria-label="Copy Phone"
                  title="Copy Phone"
                  class="w-5 h-5 rounded hover:bg-amber-100 text-slate-400 hover:text-[#D97706] transition-colors inline-flex items-center justify-center cursor-pointer">
                  <span class="w-3 h-3 flex items-center justify-center"><app-icon name="copy" /></span>
                </button>
              </div>

              <!-- Phone 2 (Alternate Number, only rendered if provided) -->
              @if (profile.phoneSecondary) {
                <div class="flex items-center gap-2 group">
                  <div class="w-7 h-7 rounded-lg bg-amber-100/80 border border-amber-200 text-[#D97706] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                    <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="mobile" /></span>
                  </div>
                  <a [href]="'tel:' + profile.phoneSecondaryTel" class="hover:text-[#18181B] font-mono font-medium transition-colors" title="Alternate Phone">
                    {{ profile.phoneSecondary }}
                  </a>
                  <button
                    (click)="copyValue(profile.phoneSecondary, 'Secondary phone number')"
                    aria-label="Copy Alternate Phone"
                    title="Copy Alternate Phone"
                    class="w-5 h-5 rounded hover:bg-amber-100 text-slate-400 hover:text-[#D97706] transition-colors inline-flex items-center justify-center cursor-pointer">
                    <span class="w-3 h-3 flex items-center justify-center"><app-icon name="copy" /></span>
                  </button>
                </div>
              }

              <!-- Location -->
              <div class="flex items-center gap-1.5 text-[#6B7280] font-medium shrink-0 ml-auto sm:ml-0">
<div class="w-7 h-7 rounded-lg bg-amber-100/80 border border-amber-200 text-[#D97706] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                    <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="location" /></span>
                  </div>
                                  <span>{{ profile.location }}</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  `
})
export class HeroComponent {
  copyTriggered = output<{ text: string; label: string }>();

  profile = PROFILE_DATA;

  copyValue(text: string, label: string): void {
    this.copyTriggered.emit({ text, label });
  }
}
