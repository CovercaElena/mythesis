import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-apply-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        
        <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 class="text-lg font-semibold text-slate-800">Apply for Topic</h3>
          <button (click)="close.emit()" class="text-slate-400 hover:text-slate-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 18 18"/></svg>
          </button>
        </div>

        <div class="p-6 max-h-[70vh] overflow-y-auto">
          <p class="text-sm text-slate-600 mb-4">Please describe your motivation and relevant skills for this thesis topic. This will be sent to the coordinator.</p>
          
          <label class="block text-sm font-medium text-slate-700 mb-1">Motivation Letter</label>
          <textarea 
            [(ngModel)]="motivation" 
            rows="5"
            placeholder="I am interested in this topic because..."
            class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
          ></textarea>
        </div>

        <div class="px-6 py-4 bg-slate-50 flex justify-end gap-3 border-t border-slate-100">
          <button 
            (click)="close.emit()" 
            class="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            Cancel
          </button>
          <button 
            (click)="submit()" 
            [disabled]="motivation().length < 10"
            class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-indigo-200"
          >
            Send Application
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fadeInUp 0.2s ease-out forwards;
    }
  `]
})
export class ApplyModalComponent {
  close = output<void>();
  apply = output<string>(); // emits the motivation text

  motivation = signal('');

  submit() {
    if (this.motivation().length >= 10) {
      this.apply.emit(this.motivation());
    }
  }
}