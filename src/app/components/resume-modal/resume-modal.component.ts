import { Component, input, output } from '@angular/core';
import { EDUCATION_DATA, EXPERIENCE_DATA, PROFILE_DATA, SKILL_CATEGORIES } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-resume-modal',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (isOpen()) {
      <div 
        class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto backdrop-blur-md bg-slate-900/50 animate-in fade-in duration-200"
        (click)="onBackdropClick($event)">
        
        <div 
          class="relative w-full max-w-4xl bg-white border border-[#E5E7EB] rounded-3xl shadow-2xl shadow-amber-950/20 overflow-hidden my-4 sm:my-8 flex flex-col max-h-[92vh]"
          (click)="$event.stopPropagation()">
          
          <!-- Top Sticky Action Bar -->
          <div class="px-6 py-4 bg-white border-b border-[#F3EFE6] flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-[#F59E0B]"></span>
              <span class="text-xs font-mono font-bold text-[#18181B] uppercase tracking-wider">
                Hemant Hajare — Verified Resume View
              </span>
            </div>

            <div class="flex items-center gap-2.5">
              <button
                (click)="printResume()"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#18181B] bg-[#FAF8F5] hover:bg-amber-50 border border-[#E5E7EB] transition-all flex items-center gap-1.5 cursor-pointer">
                <span class="w-3.5 h-3.5 text-[#D97706]"><app-icon name="printer" /></span>
                <span>Print / Save PDF</span>
              </button>

              <a
                href="Hemant_Hajare_Resume.pdf"
                download="Hemant_Hajare_Resume.pdf"
                class="btn-yellow px-4 py-1.5 rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5">
                <span class="w-3.5 h-3.5"><app-icon name="download" /></span>
                <span>Download PDF</span>
              </a>

              <button
                (click)="close.emit()"
                class="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer">
                <span class="w-4 h-4"><app-icon name="close" /></span>
              </button>
            </div>
          </div>

          <!-- Printable Document Canvas -->
          <div id="printable-resume" class="p-6 sm:p-10 overflow-y-auto bg-white text-[#18181B] font-sans leading-normal selection:bg-amber-100 selection:text-amber-900">
            
            <!-- Resume Header -->
            <div class="border-b-2 border-[#18181B] pb-4 mb-6">
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18181B] font-serif-heading uppercase">
                    {{ profile.name }}
                  </h1>
                  <p class="text-base font-bold text-[#D97706] mt-0.5 font-mono">
                    {{ profile.role }}
                  </p>
                </div>
                <div class="text-xs text-[#4B5563] sm:text-right font-mono space-y-0.5">
                  <div>{{ profile.location }} • {{ profile.phone }}</div>
                  <div>{{ profile.email }}</div>
                  <div class="text-[#D97706] font-semibold">linkedin.com/in/hemant-hajare-19074ba9</div>
                  <div class="text-[#D97706] font-semibold">github.com/hhajare7</div>
                </div>
              </div>
            </div>

            <!-- Professional Summary -->
            <div class="mb-6">
              <h2 class="text-xs font-bold uppercase tracking-widest text-[#18181B] border-b border-slate-300 pb-1 mb-2 font-mono">
                Professional Summary
              </h2>
              <p class="text-xs sm:text-[13px] text-[#374151] leading-relaxed text-justify">
                {{ profile.summary }}
              </p>
            </div>

            <!-- Technical Skills -->
            <div class="mb-6">
              <h2 class="text-xs font-bold uppercase tracking-widest text-[#18181B] border-b border-slate-300 pb-1 mb-2 font-mono">
                Technical Skills
              </h2>
              <div class="text-xs sm:text-[13px] space-y-1 text-[#374151]">
                <div><span class="font-bold text-[#18181B]">Languages:</span> TypeScript, JavaScript (ES6+), HTML5, CSS3, SCSS</div>
                <div><span class="font-bold text-[#18181B]">Angular &amp; State Management:</span> Angular (v14–v21+), RxJS, NgRx, Angular Signals, Standalone Components, Reactive Forms, Custom Validators</div>
                <div><span class="font-bold text-[#18181B]">UI Frameworks &amp; Styling:</span> PrimeNG, PrimeFlex, Tailwind CSS, Bootstrap, Angular Material, React (Foundational)</div>
                <div><span class="font-bold text-[#18181B]">Architecture &amp; Performance:</span> Multi-Tenant Architecture, Route-Level Lazy Loading, Code Splitting, Performance Optimization</div>
                <div><span class="font-bold text-[#18181B]">APIs &amp; Security:</span> RESTful APIs, HTTP Client Interceptors, Keycloak (OIDC/SSO), Role-Based Access Control (RBAC)</div>
                <div><span class="font-bold text-[#18181B]">Visualization &amp; Tooling:</span> D3.js (Heatmaps, Bar &amp; Pie Charts), Tailwind CSS, Functional Testing, Manual Testing, Cross-Browser Compatibility, Git, Angular CLI, npm, Jira, Agile</div>
              </div>
            </div>

            <!-- Professional Experience -->
            <div class="mb-6">
              <h2 class="text-xs font-bold uppercase tracking-widest text-[#18181B] border-b border-slate-300 pb-1 mb-3 font-mono">
                Professional Experience
              </h2>

              <!-- Guava Trees -->
              <div class="mb-4">
                <div class="flex items-baseline justify-between mb-1">
                  <div>
                    <span class="font-extrabold text-sm text-[#18181B]">Guava Trees Softech Pvt. Ltd.</span>
                    <span class="text-xs text-[#6B7280] ml-2">Bhopal, India</span>
                  </div>
                  <div class="text-xs font-mono font-medium text-[#4B5563]">July 2022 – May 2026</div>
                </div>
                <div class="text-xs font-semibold text-[#D97706] italic mb-2">Software Developer – Frontend</div>

                <!-- Pradhi AI Deputation -->
                <div class="pl-2 border-l-2 border-[#F59E0B] mb-3 ml-1">
                  <div class="flex items-baseline justify-between mb-1">
                    <span class="font-bold text-xs text-[#18181B]">Conversational Voice AI &amp; Analytics Platform (Client: Pradhi AI)</span>
                    <span class="text-[11px] font-mono text-[#6B7280]">Dec 2024 – May 2026</span>
                  </div>
                  <ul class="list-disc list-outside pl-4 space-y-1 text-xs text-[#374151]">
                    <li>Delivered client-side architecture for an enterprise multi-tenant AI voice analytics platform, supporting tenant-specific workflows, feature configurations, and dynamic business rules.</li>
                    <li>Modernized platform to Angular 20, migrating from legacy NgModules to modular standalone components and adopting Angular Signals for reactive state.</li>
                    <li>Built an administrative management console for prompt and template management, custom business-rule configuration, agent administration, and Role-Based Access Control (RBAC).</li>
                    <li>Implemented dynamic Reactive Forms with custom validators and FormArray controls for configurable tenant workflows, prompt templating, and metric definitions.</li>
                    <li>Built chunk-based real-time audio recording and multi-format audio upload features, transmitting serialized audio chunks to backend endpoints for low-latency ingestion.</li>
                    <li>Designed interactive conversational analytics dashboards using D3.js (call-metric heatmaps, agent comparison bar graphs, and sentiment pie charts) styled with Tailwind CSS.</li>
                    <li>Integrated Keycloak enterprise authentication with automated session token refresh, tenant-aware route guards, and centralized global exception handling.</li>
                  </ul>
                </div>

                <!-- Madina Apps -->
                <div class="pl-2 border-l-2 border-slate-300 mb-3 ml-1">
                  <div class="flex items-baseline justify-between mb-1">
                    <span class="font-bold text-xs text-[#18181B]">MADINA APPS — Multi-Tenant Web Application (MA Payments &amp; MA Member Portal)</span>
                    <span class="text-[11px] font-mono text-[#6B7280]">Core Client Project</span>
                  </div>
                  <ul class="list-disc list-outside pl-4 space-y-1 text-xs text-[#374151]">
                    <li>Delivered core Angular enhancements and Version 2.0 modernization across 20+ active tenants, supporting tenant-specific state isolation, dynamic theming, and routing.</li>
                    <li>Refactored routing architecture with modular code splitting and lazy loading, improving initial view rendering and navigation speed across portals.</li>
                    <li>Optimized state management using NgRx and RxJS, eliminating duplicate network requests across navigation flows via entity caching and memoized selectors.</li>
                    <li>Developed a reusable UI component library of 20+ components using PrimeNG and PrimeFlex, standardizing frontend interfaces and reducing boilerplate across feature modules.</li>
                    <li>Integrated RESTful APIs for payment processing and member management workflows with comprehensive client-side data validation.</li>
                  </ul>
                </div>

                <!-- Other Projects -->
                <div class="pl-2 border-l-2 border-slate-200 ml-1">
                  <div class="font-bold text-xs text-[#18181B] mb-1">Other Projects:</div>
                  <ul class="list-disc list-outside pl-4 space-y-1 text-xs text-[#374151]">
                    <li><span class="font-semibold text-[#18181B]">Invoice Management System:</span> Built an end-to-end invoice generation, tracking, and export module featuring dynamic form validation and PDF/Excel export using Angular, PrimeNG, and PrimeFlex.</li>
                    <li><span class="font-semibold text-[#18181B]">BACKLINE:</span> Developed modular Angular components for leave management, attendance tracking, and performance workflows for 150+ users; executed Angular framework upgrades.</li>
                    <li><span class="font-semibold text-[#18181B]">EMS (Employee Management System):</span> Actively utilized by organization for employee details and directory records; engineered components and routing, modernizing platform from Angular 14/15 to Angular 20 with standalone components and a config-based routing architecture.</li>
                  </ul>
                </div>

              </div>
            </div>

            <!-- Education -->
            <div>
              <h2 class="text-xs font-bold uppercase tracking-widest text-[#18181B] border-b border-slate-300 pb-1 mb-2 font-mono">
                Education
              </h2>
              <div class="flex items-baseline justify-between text-xs text-[#374151]">
                <div>
                  <span class="font-extrabold text-[#18181B]">{{ education.degree }}</span>
                  <span class="text-[#6B7280] ml-2">{{ education.institution }}, {{ education.location }}</span>
                </div>
                <div class="font-mono font-bold text-[#D97706]">Aggregate: {{ education.aggregate }}</div>
              </div>
            </div>

          </div>

          <!-- Bottom bar -->
          <div class="px-6 py-3.5 bg-[#FAF8F5] border-t border-[#F3EFE6] flex items-center justify-between text-xs font-mono text-[#6B7280]">
            <span>Ready for hiring manager evaluation</span>
            <button
              (click)="close.emit()"
              class="px-4 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[#18181B] font-semibold transition-colors cursor-pointer">
              Close Preview
            </button>
          </div>

        </div>

      </div>
    }
  `,
  styles: [`
    @media print {
      body * {
        visibility: hidden;
      }
      #printable-resume, #printable-resume * {
        visibility: visible;
      }
      #printable-resume {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        padding: 0;
        margin: 0;
      }
    }
  `]
})
export class ResumeModalComponent {
  isOpen = input<boolean>(false);
  close = output<void>();

  profile = PROFILE_DATA;
  experiences = EXPERIENCE_DATA;
  education = EDUCATION_DATA;
  skills = SKILL_CATEGORIES;

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }

  printResume(): void {
    window.print();
  }
}
