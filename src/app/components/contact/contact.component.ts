import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE_DATA, ENGAGEMENT_MODELS, EngagementModel } from '../../data/portfolio-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [IconComponent, FormsModule],
  template: `
    <section id="contact" class="py-20 lg:py-28 bg-[#FFFFFF] relative overflow-hidden">
      
      <!-- Subtle warm ambient background glow -->
      <div class="absolute bottom-0 right-1/4 w-[450px] h-[350px] bg-amber-100/40 rounded-full blur-[110px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Section Header matching "Contact Me" from screenshot -->
        <div class="max-w-3xl mb-12">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[#B45309] text-xs font-mono font-bold mb-3 shadow-xs">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
            Get In Touch
          </div>
          
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] tracking-tight font-serif-heading">
            Contact Me
          </h2>
          
          <p class="text-[#4B5563] text-base sm:text-lg mt-2.5 leading-relaxed font-normal">
            Have an open engineering role, high-scale tenant architecture challenge, or team requirement? Reach out directly.
          </p>
        </div>

        <!-- The Iconic Signature "Say, Hello!" Bright Golden Banner matching Screenshot -->
        <div class="mb-14 rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] shadow-xl shadow-amber-500/20 text-white relative overflow-hidden">
          
          <!-- Decorative geometric patterns in banner -->
          <div class="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-white/10 blur-xl pointer-events-none"></div>
          <div class="absolute left-1/3 -top-10 w-40 h-40 rounded-full bg-white/10 blur-lg pointer-events-none"></div>

          <div class="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            
            <!-- Left: Bold "Say, Hello!" matching screenshot -->
            <div class="text-center lg:text-left">
              <h3 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-serif-heading text-white">
                Say, Hello!
              </h3>
              <p class="text-amber-100 text-sm mt-1.5 font-medium">
                Open to Senior Frontend Engineer &amp; Fullstack opportunities.
              </p>
            </div>

            <!-- Center & Right: Email Box and White "Say, Hello" button matching screenshot -->
            <div class="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3 bg-white/20 p-2 sm:p-2.5 rounded-2xl backdrop-blur-md border border-white/30">
              <div class="flex items-center gap-2 px-4 py-2 w-full sm:w-auto">
                <span class="w-4 h-4 flex text-white"><app-icon name="mail" /></span>
                <span class="text-white font-mono font-bold text-sm tracking-wide break-all">
                  {{ profile.email }}
                </span>
              </div>

              <a
                [href]="'mailto:' + profile.email + '?subject=Discussion%20re%3A%20Frontend%20Engineering%20Role'"
                class="w-full sm:w-auto px-7 py-3 rounded-xl bg-white hover:bg-amber-50 text-[#D97706] font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0">
                <span>Say, Hello</span>
                <span class="w-4 h-4 flex"><app-icon name="mail" /></span>
              </a>
            </div>

          </div>
        </div>

        <!-- Engagement Models / Ways We Can Work Together -->
        <div id="engagement" class="mb-16 scroll-mt-28">
          <div class="text-center max-w-3xl mx-auto mb-10">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[#B45309] text-xs font-mono font-bold mb-3 shadow-xs">
              <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
              Flexibility & Partnership
            </div>
            <h3 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#18181B] tracking-tight font-serif-heading">
              Ways We Can Work Together
            </h3>
            <p class="text-[#4B5563] text-sm sm:text-base mt-2.5 leading-relaxed">
              Whether you are hiring for a permanent engineering leadership role, need an embedded senior contractor, or want a high-stakes project delivered on time.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            @for (model of engagementModels; track model.id) {
              <div class="premium-card rounded-2xl p-6 border border-[#E5E7EB] hover:border-amber-300 transition-all duration-300 flex flex-col justify-between group hover:shadow-lg hover:-translate-y-1">
                <div>
                  <!-- Top Badge & Timeline -->
                  <div class="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
                    <span [class]="'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border shrink-0 whitespace-nowrap ' + model.badgeClass">
                      {{ model.badge }}
                    </span>
                    <span class="text-[11px] font-mono text-[#6B7280] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                      <span class="w-3.5 h-3.5 text-[#D97706] shrink-0 flex"><app-icon name="clock" /></span>
                      <span>{{ model.timeline }}</span>
                    </span>
                  </div>

                  <!-- Title & Subtitle -->
                  <div class="flex items-start gap-3 mb-3">
                    <div class="w-10 h-10 rounded-xl bg-amber-100/80 border border-amber-200/80 text-[#D97706] flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 group-hover:bg-[#F59E0B] group-hover:text-white transition-all">
                      <span class="w-5 h-5 flex"><app-icon [name]="model.icon" /></span>
                    </div>
                    <div>
                      <h4 class="text-base font-bold text-[#18181B] leading-tight">{{ model.title }}</h4>
                      <p class="text-xs text-[#D97706] font-medium mt-0.5">{{ model.subtitle }}</p>
                    </div>
                  </div>

                  <p class="text-xs text-[#4B5563] leading-relaxed mb-4">
                    {{ model.description }}
                  </p>

                  <!-- Key Offerings List -->
                  <div class="space-y-2 pt-3 border-t border-slate-100 mb-6">
                    <div class="text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] font-bold">Key Scope & Capabilities:</div>
                    @for (item of model.offerings; track item) {
                      <div class="flex items-start gap-2 text-xs text-[#374151]">
                        <span class="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"><app-icon name="check" /></span>
                        <span>{{ item }}</span>
                      </div>
                    }
                  </div>
                </div>

                <!-- Action Button -->
                <button
                  type="button"
                  (click)="selectEngagement(model)"
                  class="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer bg-slate-900 text-white hover:bg-[#F59E0B] hover:text-white shadow-xs group-hover:shadow-md">
                  <span>{{ model.id === 'fulltime' ? 'Discuss Full-Time Role' : (model.id === 'contract' ? 'Inquire About Contract' : 'Discuss a Project') }}</span>
                  <span class="text-xs">→</span>
                </button>
              </div>
            }
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Direct Channels (7 cols) -->
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <!-- Email Card -->
            <div class="premium-card rounded-2xl p-6 border border-[#E5E7EB] flex flex-col justify-between group">
              <div>
                <div class="w-10 h-10 rounded-xl bg-amber-100/80 border border-amber-200/90 flex items-center justify-center text-[#D97706] mb-3.5 shadow-2xs group-hover:scale-105 transition-transform">
                  <span class="w-5 h-5 flex items-center justify-center"><app-icon name="mail" /></span>
                </div>
                <div class="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider mb-1 font-bold">Direct Email</div>
                <div class="text-sm font-bold text-[#18181B] font-mono break-all mb-4">{{ profile.email }}</div>
              </div>

              <div class="flex items-center gap-2">
                <a
                  [href]="'mailto:' + profile.email"
                  class="btn-yellow flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2">
                  <span>Send Email</span>
                  <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="mail" /></span>
                </a>
                <button
                  (click)="copyText(profile.email, 'Email address')"
                  class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-black transition-colors cursor-pointer flex items-center justify-center shrink-0"
                  title="Copy Email">
                  <span class="w-4 h-4 flex items-center justify-center"><app-icon name="copy" /></span>
                </button>
              </div>
            </div>

            <!-- Phone Card (Mobile / WhatsApp) -->
            <div class="premium-card rounded-2xl p-6 border border-[#E5E7EB] flex flex-col justify-between group">
              <div>
                <div class="w-10 h-10 rounded-xl bg-emerald-100/80 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-3.5 shadow-2xs group-hover:scale-105 transition-transform">
                  <span class="w-5 h-5 flex items-center justify-center"><app-icon name="mobile" /></span>
                </div>
                <div class="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider mb-2 font-bold">Mobile / WhatsApp</div>
                
                <div class="space-y-2.5 mb-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="text-[10px] font-mono text-[#6B7280]">Primary Phone</div>
                      <div class="text-sm font-bold text-[#18181B] font-mono">{{ profile.phone }}</div>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <a [href]="'tel:' + profile.phoneTel" class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60 flex items-center justify-center transition-colors" title="Call">
                        <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="phone-handset" /></span>
                      </a>
                      <button (click)="copyText(profile.phone, 'Primary phone')" class="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer" title="Copy">
                        <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="copy" /></span>
                      </button>
                    </div>
                  </div>

                  @if (profile.phoneSecondary) {
                    <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div>
                        <div class="text-[10px] font-mono text-[#6B7280]">Alternate Phone</div>
                        <div class="text-sm font-bold text-[#18181B] font-mono">{{ profile.phoneSecondary }}</div>
                      </div>
                      <div class="flex items-center gap-1.5">
                        <a [href]="'tel:' + profile.phoneSecondaryTel" class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60 flex items-center justify-center transition-colors" title="Call Alternate">
                          <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="phone-handset" /></span>
                        </a>
                        <button (click)="copyText(profile.phoneSecondary, 'Alternate phone')" class="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer" title="Copy">
                          <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="copy" /></span>
                        </button>
                      </div>
                    </div>
                  }
                </div>
              </div>

              <a
                [href]="'tel:' + profile.phoneTel"
                class="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs transition-colors text-center flex items-center justify-center gap-2">
                <span>Call Directly</span>
                <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="phone-handset" /></span>
              </a>
            </div>

            <!-- LinkedIn Card -->
            <div class="premium-card rounded-2xl p-6 border border-[#E5E7EB] flex flex-col justify-between group">
              <div>
                <div class="w-10 h-10 rounded-xl bg-sky-100/80 border border-sky-200 flex items-center justify-center text-[#0A66C2] mb-3.5 shadow-2xs group-hover:scale-105 transition-transform">
                  <span class="w-5 h-5 flex items-center justify-center"><app-icon name="linkedin" /></span>
                </div>
                <div class="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider mb-1 font-bold">LinkedIn Profile</div>
                <div class="text-xs font-bold text-[#18181B] truncate mb-4">www.linkedin.com/in/hemant-hajare-19074ba9</div>
              </div>

              <a
                [href]="profile.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0A66C2] bg-sky-50 hover:bg-sky-100 border border-sky-200/80 transition-colors text-center flex items-center justify-center gap-1.5 shadow-2xs">
                <span>Connect on LinkedIn</span>
                <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="external" /></span>
              </a>
            </div>

            <!-- GitHub Card -->
            <div class="premium-card rounded-2xl p-6 border border-[#E5E7EB] flex flex-col justify-between group">
              <div>
                <div class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 mb-3.5 shadow-2xs group-hover:scale-105 transition-transform">
                  <span class="w-5 h-5 flex items-center justify-center"><app-icon name="github" /></span>
                </div>
                <div class="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider mb-1 font-bold">GitHub Repositories</div>
                <div class="text-xs font-bold text-[#18181B] font-mono truncate mb-4">www.github.com/hhajare7</div>
              </div>

              <a
                [href]="profile.github"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors text-center flex items-center justify-center gap-1.5 shadow-2xs">
                <span>View GitHub Profile</span>
                <span class="w-3.5 h-3.5 flex items-center justify-center"><app-icon name="external" /></span>
              </a>
            </div>

          </div>

          <!-- Quick Email Composer (5 cols) -->
          <div id="recruiter-composer" class="lg:col-span-5 premium-card rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] scroll-mt-28">
            <h3 class="text-xl font-bold text-[#18181B] mb-1 flex items-center gap-2 font-serif-heading">
              <span class="w-4 h-4 flex text-[#D97706]"><app-icon name="mail" /></span>
              Quick Recruiter Message
            </h3>
            <p class="text-xs text-[#6B7280] mb-6">
              Enter your role and click send to open your email client pre-filled.
            </p>

            <form (ngSubmit)="sendMail()" class="space-y-4">
              <div>
                <label class="block text-xs font-mono text-[#374151] font-bold mb-1.5">Your Name or Company</label>
                <input 
                  type="text" 
                  [(ngModel)]="recruiterName" 
                  name="recruiterName"
                  placeholder="e.g. Acme Tech Hiring Team" 
                  class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] text-[#18181B] text-xs placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#F59E0B] focus:bg-white transition-colors" />
              </div>

              <div>
                <label class="block text-xs font-mono text-[#374151] font-bold mb-1.5">Role / Position</label>
                <input 
                  type="text" 
                  [(ngModel)]="jobRole" 
                  name="jobRole"
                  placeholder="e.g. Senior Frontend Engineer (Angular)" 
                  class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] text-[#18181B] text-xs placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#F59E0B] focus:bg-white transition-colors" />
              </div>

              <div>
                <label class="block text-xs font-mono text-[#374151] font-bold mb-1.5">Message / Details</label>
                <textarea 
                  rows="3" 
                  [(ngModel)]="message" 
                  name="message"
                  placeholder="Hello Hemant, we reviewed your multi-tenant and Pradhi AI experience and would love to connect..." 
                  class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] text-[#18181B] text-xs placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#F59E0B] focus:bg-white transition-colors resize-none"></textarea>
              </div>

              <button 
                type="submit" 
                class="btn-yellow w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer">
                <span class="w-4 h-4"><app-icon name="mail" /></span>
                <span>Send via Email Client</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  `
})
export class ContactComponent {
  copyTriggered = output<{ text: string; label: string }>();

  profile = PROFILE_DATA;
  engagementModels = ENGAGEMENT_MODELS;

  recruiterName = signal('');
  jobRole = signal('');
  message = signal('');

  selectEngagement(model: EngagementModel): void {
    this.jobRole.set(model.defaultRoleValue);
    this.message.set(
      `Hello Hemant,\n\nWe are interested in discussing an engagement regarding ${model.title} (${model.subtitle}). We would like to connect and discuss requirements, timeline, and next steps.`
    );
    const element = document.getElementById('recruiter-composer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  copyText(text: string, label: string): void {
    this.copyTriggered.emit({ text, label });
  }

  sendMail(): void {
    const name = this.recruiterName() || 'Recruiter / Hiring Team';
    const role = this.jobRole() || 'Frontend Engineering Opportunity';
    const body = this.message() || `Hi Hemant,\n\nWe saw your profile and would like to discuss an opportunity for ${role}.\n\nBest regards,\n${name}`;

    const subject = encodeURIComponent(`Opportunity Discussion: ${role} - ${name}`);
    const encodedBody = encodeURIComponent(body);

    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${encodedBody}`;
  }
}
