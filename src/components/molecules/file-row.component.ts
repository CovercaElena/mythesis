import { Component, input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ThesisDocument } from '../../services/thesis.service';

@Component({
  selector: 'app-file-row',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors group">
      <div class="flex items-center gap-3">
         <div class="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
         </div>
         <div>
            <p class="text-sm font-medium text-slate-800">{{ doc().name }}</p>
            <div class="flex gap-2 text-xs text-slate-500">
                <span class="capitalize">{{ doc().type.toLowerCase() }}</span> • <span>{{ doc().uploadedAt | date:'shortDate' }}</span>
                @if (doc().isPrivate) {
                    <span class="text-amber-600 flex items-center gap-1 font-medium">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        Private
                    </span>
                }
            </div>
         </div>
      </div>
      <a [href]="doc().url" [download]="doc().name" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 opacity-80 hover:opacity-100">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Download
      </a>
    </div>
  `
})
export class FileRowComponent {
  doc = input.required<ThesisDocument>();
}