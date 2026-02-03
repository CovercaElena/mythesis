import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-thesis-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        
        <!-- Header -->
        <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 class="text-lg font-semibold text-slate-800">Propose New Topic</h3>
          <button (click)="close.emit()" class="text-slate-400 hover:text-slate-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 18 18"/></svg>
          </button>
        </div>

        <!-- Body -->
        <div class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Topic Title</label>
            <input 
              type="text" 
              [(ngModel)]="title" 
              placeholder="e.g. Analysis of Deep Learning..."
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Thesis Type</label>
            <select 
              [(ngModel)]="type"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
            >
              <option value="Bachelor">Bachelor (Licență)</option>
              <option value="Dissertation">Master (Disertație)</option>
              <option value="PhD">PhD (Doctorat)</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Tags (comma separated)</label>
            <input 
              type="text" 
              [(ngModel)]="tagsInput" 
              placeholder="e.g. AI, Java, Security"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea 
              [(ngModel)]="description" 
              rows="4"
              placeholder="Describe the objectives and technologies..."
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
            ></textarea>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 bg-slate-50 flex justify-end gap-3 border-t border-slate-100">
          <button 
            (click)="close.emit()" 
            class="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
          >
            Cancel
          </button>
          <button 
            (click)="submit()" 
            [disabled]="!isValid()"
            class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-indigo-200"
          >
            Publish Topic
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
export class CreateThesisModalComponent {
  close = output<void>();
  save = output<{ title: string, description: string, type: 'Bachelor' | 'Dissertation' | 'PhD', tags: string[] }>();

  title = signal('');
  type = signal<'Bachelor' | 'Dissertation' | 'PhD'>('Bachelor');
  tagsInput = signal('');
  description = signal('');

  isValid() {
    return this.title().length > 5 && this.description().length > 10;
  }

  submit() {
    if (this.isValid()) {
      const tags = this.tagsInput().split(',').map(t => t.trim()).filter(t => t.length > 0);
      this.save.emit({
        title: this.title(),
        description: this.description(),
        type: this.type(),
        tags
      });
    }
  }
}