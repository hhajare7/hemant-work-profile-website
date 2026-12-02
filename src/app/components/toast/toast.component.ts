import { Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (message(); as msg) {
      <div class="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#18181B] border border-amber-400/40 text-white shadow-2xl shadow-amber-950/20 animate-in slide-in-from-bottom-5 duration-200">
        <span class="w-5 h-5 text-[#F59E0B]"><app-icon name="check" /></span>
        <span class="text-xs font-semibold">{{ msg }}</span>
      </div>
    }
  `
})
export class ToastComponent {
  message = input<string | null>(null);
}
