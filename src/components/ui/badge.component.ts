import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
      [class]="badgeClasses()">
      {{ label() }}
    </span>
  `
})
export class BadgeComponent {
  label = input.required<string>();
  color = input<'blue' | 'green' | 'yellow' | 'gray'>('gray');

  badgeClasses = computed(() => {
    switch (this.color()) {
      case 'blue': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'green': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'yellow': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'gray': return 'bg-slate-50 text-slate-600 border-slate-200';
      default: return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  });
}