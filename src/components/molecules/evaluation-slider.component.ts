import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EvaluationCriterion } from '../../services/thesis.service';

@Component({
  selector: 'app-evaluation-slider',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white border border-slate-200 rounded-xl p-5 transition-colors shadow-sm select-none"
         [class.hover:border-indigo-300]="!readonly()"
         [class.group]="!readonly()">
        <div class="flex justify-between items-start mb-2" [class.mb-4]="!readonly()">
            <div>
                <h4 class="font-bold text-slate-700 text-sm" [class.text-base]="!readonly()">{{ criterion().name }}</h4>
                <div class="flex items-center gap-2 mt-0.5">
                    @if (!readonly()) {
                        <p class="text-xs text-slate-400">Impact: {{ criterion().weight * 100 }}%</p>
                    } @else {
                        <span class="text-xs font-semibold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">{{ criterion().weight * 100 }}% Impact</span>
                    }
                </div>
            </div>
            <div class="flex items-end gap-2" [class.flex-col]="!readonly()" [class.items-end]="!readonly()" [class.gap-0]="!readonly()">
                 <span class="text-2xl font-bold transition-colors duration-300" 
                       [class]="getScoreColor(criterion().score)">{{ criterion().score }}</span>
                 <span class="text-xs text-slate-400" [class.mb-1]="readonly()">/ 10</span>
            </div>
        </div>
        
        @if (!readonly()) {
            <!-- Custom Interactive Slider -->
            <div class="relative h-8 w-full rounded-full bg-slate-100 cursor-pointer group-hover:bg-slate-200 transition-colors">
                <!-- Visual Fill -->
                <div class="absolute top-0 left-0 h-full rounded-l-full transition-colors duration-300"
                        [class.rounded-r-full]="criterion().score === 10"
                        [class]="getScoreGradientClass(criterion().score)"
                        [style.width.%]="criterion().score * 10">
                </div>
                
                <!-- Visual Thumb -->
                <div class="absolute top-1/2 -translate-y-1/2 h-6 w-6 bg-white rounded-full shadow-md border border-slate-200 pointer-events-none z-20"
                        [style.left.%]="criterion().score * 10"
                        style="transform: translate(-50%, -50%)">
                </div>

                <!-- Input Layer -->
                <input type="range" min="1" max="10" step="1"
                        [value]="criterion().score"
                        (input)="onInput($event)"
                        class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                        title="Adjust score">
            </div>
            
            <div class="flex justify-between text-xs text-slate-400 mt-2 px-1">
                <span>Poor (1)</span>
                <span>Average (5)</span>
                <span>Excellent (10)</span>
            </div>
        } @else {
            <!-- Read-only Progress bar -->
            <div class="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full rounded-full" 
                        [class]="getScoreGradientClass(criterion().score)"
                        [style.width.%]="criterion().score * 10"></div>
            </div>
        }
    </div>
  `
})
export class EvaluationSliderComponent {
  criterion = input.required<EvaluationCriterion>();
  readonly = input<boolean>(false);
  valueChange = output<number>();

  onInput(event: Event) {
    const val = Number((event.target as HTMLInputElement).value);
    this.valueChange.emit(val);
  }

  getScoreColor(score: number): string {
    if (score >= 9) return 'text-emerald-600';
    if (score >= 7) return 'text-indigo-600';
    if (score >= 5) return 'text-amber-600';
    return 'text-red-500';
  }

  getScoreGradientClass(score: number): string {
    if (score >= 9) return 'bg-gradient-to-r from-emerald-400 to-emerald-500';
    if (score >= 7) return 'bg-gradient-to-r from-indigo-400 to-indigo-500';
    if (score >= 5) return 'bg-gradient-to-r from-amber-400 to-amber-500';
    return 'bg-gradient-to-r from-red-400 to-red-500';
  }
}