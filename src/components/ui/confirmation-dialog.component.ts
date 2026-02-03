import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmationDialogService } from '../../services/confirmation-dialog.service';

@Component({
    selector: 'app-confirmation-dialog',
    standalone: true,
    imports: [CommonModule],
    template: `
    @if (service.isOpen()) {
      <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity animate-fade-in">
        <div class="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-scale-in">
          
          <div class="p-6">
            <div class="flex items-center gap-3 mb-4">
              <div [ngClass]="getIconBgColor()" class="w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" class="text-white" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                   @if (service.options().type === 'danger') {
                     <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                   } @else {
                     <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
                   }
                 </svg>
              </div>
              <h3 class="text-lg font-semibold text-slate-800">{{ service.options().title }}</h3>
            </div>
            
            <p class="text-slate-600 mb-6 leading-relaxed">{{ service.options().message }}</p>
            
            <div class="flex justify-end gap-3">
              <button 
                (click)="service.resolve(false)"
                class="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
              >
                {{ service.options().cancelText }}
              </button>
              <button 
                (click)="service.resolve(true)"
                [ngClass]="getButtonColor()"
                class="px-4 py-2 text-sm font-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors shadow-sm"
              >
                {{ service.options().confirmText }}
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
    styles: [`
    .animate-fade-in { animation: fadeIn 0.2s ease-out; }
    .animate-scale-in { animation: scaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes scaleIn {
      from { transform: scale(0.95); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `]
})
export class ConfirmationDialogComponent {
    service = inject(ConfirmationDialogService);

    getIconBgColor() {
        switch (this.service.options().type) {
            case 'danger': return 'bg-red-500';
            case 'warning': return 'bg-amber-500';
            default: return 'bg-blue-500';
        }
    }

    getButtonColor() {
        switch (this.service.options().type) {
            case 'danger': return 'bg-red-600 hover:bg-red-700 focus:ring-red-500 shadow-red-200';
            case 'warning': return 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500 shadow-amber-200';
            default: return 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500 shadow-indigo-200';
        }
    }
}
