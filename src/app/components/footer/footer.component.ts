import { Component, output } from '@angular/core';
import { PROFILE_DATA } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IconComponent],
  template: `
    <footer class="py-16 border-t border-[#F3EFE6] bg-[#FFFFFF] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- 3 Column Layout Matching "LETS TALK | INFO | WHY ME ?" in Mockup -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#F3EFE6]">
          
          <!-- Column 1: LETS TALK (4 cols) -->
          <div class="lg:col-span-4 space-y-4">
            <h4 class="text-xs font-mono font-bold uppercase tracking-widest text-[#18181B] flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
              LETS TALK
            </h4>
            
            <div class="text-xs text-[#6B7280] space-y-2 font-mono leading-relaxed">
              <div><strong class="text-[#18181B]">Location:</strong> {{ profile.location }}</div>
              <div><strong class="text-[#18181B]">Phone:</strong> {{ profile.phone }}</div>
              @if (profile.phoneSecondary) {
                <div><strong class="text-[#18181B]">Alt Phone:</strong> {{ profile.phoneSecondary }}</div>
              }
              <div><strong class="text-[#18181B]">WhatsApp:</strong> +91 79997 65523</div>
              <div><strong class="text-[#18181B]">Email:</strong> {{ profile.email }}</div>
            </div>
          </div>

          <!-- Column 2: INFO (4 cols) -->
          <div class="lg:col-span-4 space-y-4">
            <h4 class="text-xs font-mono font-bold uppercase tracking-widest text-[#18181B] flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
              INFO
            </h4>

            <div class="grid grid-cols-2 gap-2 text-xs font-semibold text-[#4B5563]">
              <a href="#overview" class="hover:text-[#D97706] transition-colors">Home Page</a>
              <a href="#about" class="hover:text-[#D97706] transition-colors">About Me</a>
              <a href="#projects" class="hover:text-[#D97706] transition-colors">Projects &amp; Work</a>
              <a href="#specialty" class="hover:text-[#D97706] transition-colors">My Specialty</a>
              <a href="#experience" class="hover:text-[#D97706] transition-colors">Experience</a>
              <a href="Hemant_Hajare_Resume.pdf" target="_blank" rel="noopener noreferrer" class="hover:text-[#D97706] transition-colors cursor-pointer">
                Resume (PDF)
              </a>
            </div>
          </div>

          <!-- Column 3: WHY ME ? (4 cols) -->
          <div class="lg:col-span-4 space-y-4">
            <h4 class="text-xs font-mono font-bold uppercase tracking-widest text-[#18181B] flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
              WHY ME ?
            </h4>

            <p class="text-xs text-[#6B7280] leading-relaxed font-normal">
              Frontend Engineer specializing in scalable enterprise web platforms, dynamic schema-driven forms, multi-tenant architectures, and modern reactive component systems.
            </p>
          </div>

        </div>

        <!-- Bottom Copyright & Social Icons matching reference -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          
          <div class="flex items-center gap-2 font-mono">
            <span class="font-serif-heading font-extrabold text-base text-[#D97706]">Hemant</span>
            <span>© 2026 Hemant Hajare. All rights reserved.</span>
          </div>

          <!-- Refined Sleek Social Links -->
          <div class="flex items-center gap-2">
            <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] hover:border-amber-400 hover:bg-amber-50 text-stone-700 hover:text-amber-700 flex items-center justify-center transition-all shadow-2xs" title="LinkedIn">
              <span class="w-4 h-4 flex items-center justify-center"><app-icon name="linkedin" /></span>
            </a>
            <a [href]="profile.github" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] hover:border-amber-400 hover:bg-amber-50 text-stone-700 hover:text-amber-700 flex items-center justify-center transition-all shadow-2xs" title="GitHub">
              <span class="w-4 h-4 flex items-center justify-center"><app-icon name="github" /></span>
            </a>
            <a [href]="'mailto:' + profile.email" class="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] hover:border-amber-400 hover:bg-amber-50 text-stone-700 hover:text-amber-700 flex items-center justify-center transition-all shadow-2xs" title="Email">
              <span class="w-4 h-4 flex items-center justify-center"><app-icon name="mail" /></span>
            </a>
            <a [href]="'tel:' + profile.phoneTel" class="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] hover:border-amber-400 hover:bg-amber-50 text-stone-700 hover:text-amber-700 flex items-center justify-center transition-all shadow-2xs" title="Mobile / Phone">
              <span class="w-4 h-4 flex items-center justify-center"><app-icon name="mobile" /></span>
            </a>
          </div>

        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {
  profile = PROFILE_DATA;
}
