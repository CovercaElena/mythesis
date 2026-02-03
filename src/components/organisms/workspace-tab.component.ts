import { Component, input, output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Thesis, ThesisDocument } from '../../services/thesis.service';
import { FileRowComponent } from '../molecules/file-row.component';

@Component({
  selector: 'app-workspace-tab',
  standalone: true,
  imports: [CommonModule, FileRowComponent],
  template: `
    @if (isAssigned()) {
        <div class="space-y-6">
            <!-- Action Bar -->
            <div class="flex flex-wrap gap-3">
            <input type="file" #fileInput class="hidden" (change)="onFileSelected($event, fileInput)">
            
            <button (click)="generateRequest.emit()" class="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 text-slate-700 flex items-center gap-2 shadow-sm transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                Generate Request Form
            </button>
            <button (click)="fileInput.click()" class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2 shadow-sm shadow-indigo-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    Upload Document
            </button>
            </div>

            <!-- Document List -->
            <div class="space-y-3">
            <h4 class="text-sm font-bold text-slate-500 uppercase tracking-wider">Project Files</h4>
            @for (doc of thesis().documents; track doc.id) {
                <app-file-row [doc]="doc" />
            } @empty {
                <p class="text-slate-400 italic text-sm">No documents uploaded yet.</p>
            }
            </div>
        </div>
    } @else {
        <div class="flex flex-col items-center justify-center h-full text-center p-8">
            <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </div>
            <h3 class="text-lg font-medium text-slate-800">Workspace Locked</h3>
            <p class="text-slate-500 max-w-sm mt-2">This thesis is not yet assigned. Once a student is accepted, the document management and collaboration features will become available.</p>
        </div>
    }
  `
})
export class WorkspaceTabComponent {
  thesis = input.required<Thesis>();
  isAssigned = input.required<boolean>();
  
  upload = output<File>();
  generateRequest = output<void>();

  onFileSelected(event: Event, input: HTMLInputElement) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
        this.upload.emit(file);
        input.value = '';
    }
  }
}