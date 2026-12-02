import { Component, output } from '@angular/core';
import { PROFILE_DATA } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="about" class="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#F3EFE6] relative overflow-hidden">
      
      <!-- Subtle warm ambient background glow -->
      <div class="absolute top-1/2 left-0 w-96 h-96 bg-amber-100/40 rounded-full blur-[110px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <!-- Left Column: Story & Narrative (7 cols) -->
          <div class="lg:col-span-7 flex flex-col items-start">
            
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[#B45309] text-xs font-mono font-bold mb-4 shadow-xs">
              <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
              Professional Background
            </div>

            <!-- Big Serif Heading matching mockup -->
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] tracking-tight font-serif-heading mb-6">
              About Me
            </h2>

            <div class="space-y-4 text-base sm:text-[17px] text-[#4B5563] leading-relaxed font-normal">
              <p>
                I am a dedicated <strong class="text-[#18181B] font-semibold">Frontend Engineer</strong> specializing in architecting scalable <strong class="text-[#18181B] font-semibold">enterprise SaaS platforms</strong>, <strong class="text-[#18181B] font-semibold">multi-tenant architectures</strong>, and high-performance web applications using modern <strong class="text-[#18181B] font-semibold">Angular</strong>, <strong class="text-[#18181B] font-semibold">TypeScript</strong>, and <strong class="text-[#18181B] font-semibold">JavaScript</strong>.
              </p>
              
              <p>
                Throughout my production work, I have engineered complex <strong class="text-[#18181B] font-semibold">schema-driven dynamic forms</strong> with <strong class="text-[#18181B] font-semibold">nested FormArrays</strong>, conditional validations, <strong class="text-[#18181B] font-semibold">runtime workflow engines</strong>, and <strong class="text-[#18181B] font-semibold">interactive data visualization dashboards</strong>. My work includes building <strong class="text-[#18181B] font-semibold">audio recording and streaming</strong> modules for voice analytics, real-time client-side pipelines, and responsive enterprise interfaces.
              </p>

              <p>
                I focus on <strong class="text-[#18181B] font-semibold">frontend modernization</strong>, establishing robust <strong class="text-[#18181B] font-semibold">multi-tenant state isolation</strong>, dynamic theming systems, and building <strong class="text-[#18181B] font-semibold">reusable UI component libraries</strong> using <strong class="text-[#18181B] font-semibold">PrimeNG</strong>, <strong class="text-[#18181B] font-semibold">Angular Material</strong>, and <strong class="text-[#18181B] font-semibold">Tailwind CSS</strong> to guarantee clean code quality, <strong class="text-[#18181B] font-semibold">high performance</strong>, and seamless user experiences.
              </p>
            </div>

            <!-- Highlights Badges -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-8 w-full">
              <div class="p-3.5 rounded-2xl bg-[#FCFBF8] border border-[#F3EFE6] hover:border-amber-300 transition-colors">
                <div class="text-xs font-mono text-[#D97706] font-bold">FORMS &amp; WORKFLOWS</div>
                <div class="text-sm font-extrabold text-[#18181B] mt-0.5">Dynamic Forms, Schemas</div>
              </div>
              <div class="p-3.5 rounded-2xl bg-[#FCFBF8] border border-[#F3EFE6] hover:border-amber-300 transition-colors">
                <div class="text-xs font-mono text-[#D97706] font-bold">STATE &amp; REACTIVITY</div>
                <div class="text-sm font-extrabold text-[#18181B] mt-0.5">Signals, RxJS &amp; NgRx</div>
              </div>
              <div class="p-3.5 rounded-2xl bg-[#FCFBF8] border border-[#F3EFE6] hover:border-amber-300 transition-colors">
                <div class="text-xs font-mono text-[#D97706] font-bold">UI ARCHITECTURE</div>
                <div class="text-sm font-extrabold text-[#18181B] mt-0.5">Component Libraries</div>
              </div>
            </div>

            <!-- Action Button matching image -->
            <div class="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                class="btn-yellow px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer">
                <span>Hire Me</span>
                <span class="w-4 h-4"><app-icon name="mail" /></span>
              </a>

              <a
                href="#specialty"
                class="btn-yellow-outline px-6 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2">
                <span>Explore Specialty</span>
                <span>↓</span>
              </a>
            </div>

          </div>

          <!-- Right Column: Workplace / Personal Photography (5 cols) -->
          <div class="lg:col-span-5 relative">
            <div class="relative rounded-3xl overflow-hidden border-2 border-[#F3EFE6] shadow-xl shadow-amber-950/5 group">
              <img
                src="images/hemant-styled.jpg"
                alt="Hemant Hajare - Software Developer Frontend"
                class="w-full h-[440px] sm:h-[480px] object-cover object-[center_32%] group-hover:scale-102 transition-transform duration-500"
                loading="lazy" />

              <!-- Decorative Badge Overlay -->
              <div class="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 shadow-lg flex items-center justify-between">
                <div>
                  <div class="text-[11px] font-mono uppercase tracking-wider text-[#D97706] font-bold">FRONTEND SPECIALIST</div>
                  <div class="text-sm font-extrabold text-[#18181B]">Hemant Hajare • Angular &amp; React</div>
                </div>
                <div class="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
                  <span class="w-4 h-4"><app-icon name="layers" /></span>
                </div>
              </div>
            </div>

            <!-- Decorative corner accent -->
            <div class="absolute -bottom-3 -right-3 w-24 h-24 bg-amber-400/20 rounded-full blur-2xl pointer-events-none"></div>
          </div>

        </div>

      </div>
    </section>
  `
})
export class AboutComponent {
  profile = PROFILE_DATA;
}
