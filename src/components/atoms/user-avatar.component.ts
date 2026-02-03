import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="containerClasses()">
      @if (src()) {
        <img [src]="src()" [alt]="alt()" class="w-full h-full object-cover rounded-full" />
      } @else {
        <span [class]="textClasses()">{{ initials() }}</span>
      }
    </div>
  `
})
export class UserAvatarComponent {
  src = input<string | undefined>();
  name = input.required<string>();
  alt = input<string>('User avatar');
  size = input<'sm' | 'md' | 'lg'>('md');
  bgColor = input<string>('bg-indigo-100');
  textColor = input<string>('text-indigo-700');

  initials = computed(() => this.name().charAt(0).toUpperCase());

  containerClasses = computed(() => {
    const base = `rounded-full flex items-center justify-center shrink-0 border border-slate-100 overflow-hidden ${this.bgColor()}`;
    switch (this.size()) {
      case 'sm': return `${base} w-6 h-6`;
      case 'lg': return `${base} w-10 h-10 rounded-lg`; // slightly different style for large
      default: return `${base} w-8 h-8`;
    }
  });

  textClasses = computed(() => {
    const base = `font-bold ${this.textColor()}`;
    switch (this.size()) {
      case 'sm': return `${base} text-[10px]`;
      case 'lg': return `${base} text-sm`;
      default: return `${base} text-xs`;
    }
  });
}