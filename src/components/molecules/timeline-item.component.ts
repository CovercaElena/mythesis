import { Component, input, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { TimelineEvent } from '../../services/thesis.service';

@Component({
  selector: 'app-timeline-item',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="relative flex gap-4">
      <!-- Dot -->
      <div class="w-3 h-3 mt-1.5 rounded-full border-2 z-10 bg-white transition-colors duration-300"
           [class.border-green-500]="event().status === 'COMPLETED'"
           [class.bg-green-500]="event().status === 'COMPLETED'"
           [class.border-indigo-500]="event().status === 'IN_PROGRESS'"
           [class.border-slate-300]="event().status === 'PENDING'">
      </div>
      <div>
        <p class="text-sm font-semibold transition-colors duration-300" 
           [class.text-slate-800]="event().status !== 'PENDING'"
           [class.text-slate-400]="event().status === 'PENDING'">
           {{ formatStage(event().stage) }}
        </p>
        @if (event().status !== 'PENDING') {
           <p class="text-xs text-slate-500">{{ event().status === 'IN_PROGRESS' ? 'In Progress' : (event().date | date:'mediumDate') }}</p>
        }
      </div>
    </div>
  `
})
export class TimelineItemComponent {
  event = input.required<TimelineEvent>();

  formatStage(stage: string) {
      return stage.charAt(0) + stage.slice(1).toLowerCase();
  }
}