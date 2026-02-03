import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-empty-state',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="flex flex-col items-center justify-center py-16 text-center animate-fade-in-up">
      <!-- Illustration -->
      <div class="w-48 h-48 mb-6 bg-indigo-50/50 rounded-full flex items-center justify-center relative overflow-hidden">
         <div class="absolute inset-0 bg-gradient-to-tr from-indigo-100/40 to-purple-100/40 opacity-50"></div>
         
         <svg xmlns="http://www.w3.org/2000/svg" class="w-24 h-24 text-indigo-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M9 15h6" />
            <path d="M9 11h6" />
            <path d="M9 19h6" />
         </svg>
         
         <!-- Decorative Elements -->
         <div class="absolute top-10 right-10 w-3 h-3 bg-purple-300 rounded-full opacity-50 animate-bounce" style="animation-delay: 0.1s"></div>
         <div class="absolute bottom-12 left-12 w-2 h-2 bg-indigo-300 rounded-full opacity-50 animate-bounce" style="animation-delay: 0.3s"></div>
      </div>

      <h3 class="text-lg font-bold text-slate-800 mb-2">{{ title() }}</h3>
      <p class="text-slate-500 max-w-sm mx-auto mb-6 leading-relaxed">{{ message() }}</p>

      @if (actionLabel()) {
        <button (click)="action.emit()" class="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all flex items-center gap-2">
            @if(iconName() === 'plus') {
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
            }
            {{ actionLabel() }}
        </button>
      }
    </div>
  `,
    styles: [`
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fadeInUp 0.4s ease-out forwards;
    }
  `]
})
export class EmptyStateComponent {
    title = input.required<string>();
    message = input.required<string>();
    actionLabel = input<string>();
    iconName = input<'plus' | 'refresh'>('plus');

    action = output<void>();
}
