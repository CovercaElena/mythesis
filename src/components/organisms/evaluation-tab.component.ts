import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule, DecimalPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Thesis, EvaluationCriterion, ThesisEvaluation } from '../../services/thesis.service';
import { EvaluationSliderComponent } from '../molecules/evaluation-slider.component';

@Component({
  selector: 'app-evaluation-tab',
  standalone: true,
  imports: [CommonModule, FormsModule, EvaluationSliderComponent, DecimalPipe, DatePipe],
  template: `
    @if (thesis().evaluation; as ev) {
        <!-- VIEW MODE (Already Evaluated) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full animate-fade-in-up">
            <div class="lg:col-span-2 space-y-6 overflow-y-auto pr-2">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-bold text-slate-800 text-lg">
                        {{ canManage() ? 'Evaluation Results' : 'Your Evaluation Results' }}
                    </h3>
                    <div class="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200 flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                        FINISHED
                    </div>
                </div>
                
                <div class="grid grid-cols-1 gap-4">
                    @for (c of ev.criteria; track c.name) {
                        <app-evaluation-slider [criterion]="c" [readonly]="true" />
                    }
                </div>
                
                <div class="bg-slate-50 rounded-xl p-4 md:p-6 border border-slate-200">
                    <h4 class="font-bold text-slate-800 mb-2">
                        {{ canManage() ? 'Coordinator Feedback' : 'Feedback from Coordinator' }}
                    </h4>
                    <p class="text-slate-700 whitespace-pre-wrap text-sm md:text-base">{{ ev.generalFeedback }}</p>
                </div>
            </div>

            <div class="lg:col-span-1">
                    <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8 flex flex-col items-center text-center">
                    <p class="text-slate-500 text-sm font-medium uppercase tracking-wider mb-6">Final Grade</p>
                    
                    <div class="relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full border-8 mb-6 transition-colors duration-500"
                            [class]="getGradeBorderColor(ev.finalGrade)">
                        <div class="flex flex-col items-center">
                            <span class="text-4xl md:text-5xl font-black text-slate-800">{{ ev.finalGrade | number:'1.1-1' }}</span>
                        </div>
                    </div>
                    <div class="bg-slate-50 rounded-lg px-4 py-2 mb-4">
                            <p class="text-sm font-semibold text-slate-700">{{ getGradeLabel(ev.finalGrade) }}</p>
                    </div>
                        <p class="text-xs text-slate-400">Submitted {{ ev.submittedAt | date:'mediumDate' }}</p>
                    </div>
            </div>
        </div>

    } @else if (canManage() && isAssigned() && isDefenseFinished()) {
        <!-- EDIT MODE (Coordinator Grading) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
            <!-- Criteria Column -->
            <div class="lg:col-span-2 space-y-6 overflow-y-auto pr-2 pb-10">
                <h3 class="font-bold text-slate-800 text-lg">Evaluation Rubric</h3>
                <p class="text-slate-500 text-sm -mt-4 mb-4">Adjust the sliders to score each criterion based on the student's performance.</p>
                
                @for (c of activeCriteria(); track c.name; let i = $index) {
                    <app-evaluation-slider 
                        [criterion]="c" 
                        [readonly]="false" 
                        (valueChange)="updateCriterion(i, $event)" 
                    />
                }
            </div>

            <!-- Summary Column -->
            <div class="lg:col-span-1">
                <div class="sticky top-0 space-y-4">
                    <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 flex flex-col items-center text-center relative overflow-hidden transition-all duration-500">
                        <div class="absolute top-0 left-0 w-full h-1 transition-colors duration-500" [class]="getGradeGradient(calculatedGrade())"></div>
                        
                        <p class="text-slate-500 text-sm font-medium uppercase tracking-wider mb-4">Projected Grade</p>
                        
                        <div class="relative flex items-center justify-center w-32 h-32 rounded-full border-8 mb-4 transition-colors duration-500"
                                [class]="getGradeBorderColor(calculatedGrade())">
                            <div class="flex flex-col items-center">
                                <span class="text-4xl font-black text-slate-800">{{ calculatedGrade() | number:'1.1-1' }}</span>
                                <span class="text-xs text-slate-400 font-medium">/ 10</span>
                            </div>
                        </div>

                        <p class="text-sm font-semibold text-slate-700 px-4 py-1 bg-slate-50 rounded-lg mb-2">
                            {{ getGradeLabel(calculatedGrade()) }}
                        </p>
                    </div>

                    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
                        <label class="block text-sm font-bold text-slate-700 mb-2">Coordinator Feedback</label>
                        <textarea 
                            [(ngModel)]="feedbackInput" 
                            rows="6" 
                            placeholder="Provide detailed feedback for the student..." 
                            class="w-full text-sm border-0 bg-slate-50 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none resize-none placeholder:text-slate-400 text-slate-700"
                        ></textarea>
                    </div>

                    <button (click)="onSubmit()" class="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform active:scale-[0.98]">
                        Finalize Evaluation
                    </button>
                </div>
            </div>
        </div>
    } @else {
        <!-- PENDING / LOCKED VIEW -->
        <div class="flex flex-col items-center justify-center py-12 text-center h-full">
            <div class="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
                @if (!isDefenseFinished()) {
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                } @else {
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                }
            </div>
            <h3 class="text-xl font-bold text-slate-800 mb-2">
                {{ !isDefenseFinished() ? 'Evaluation Locked' : 'Evaluation Pending' }}
            </h3>
            <p class="text-slate-500 max-w-md mx-auto px-4">
                {{ pendingMessage() }}
            </p>
        </div>
    }
  `
})
export class EvaluationTabComponent {
  thesis = input.required<Thesis>();
  canManage = input.required<boolean>();
  isAssigned = input.required<boolean>();
  isDefenseFinished = input.required<boolean>();
  pendingMessage = input.required<string>();

  saveEvaluation = output<ThesisEvaluation>();

  // Local state for editing
  feedbackInput = signal('');
  activeCriteria = signal<EvaluationCriterion[]>([
    { name: 'Scientific Quality & Research', weight: 0.4, score: 8 },
    { name: 'Practical Implementation', weight: 0.3, score: 8 },
    { name: 'Paper Structure & Documentation', weight: 0.2, score: 8 },
    { name: 'Presentation & Defense', weight: 0.1, score: 8 }
  ]);

  calculatedGrade = computed(() => {
    return this.activeCriteria().reduce((acc, c) => acc + (c.score * c.weight), 0);
  });

  updateCriterion(index: number, val: number) {
    this.activeCriteria.update(prev => {
        const next = [...prev];
        next[index] = { ...next[index], score: val };
        return next;
    });
  }

  onSubmit() {
      this.saveEvaluation.emit({
          criteria: this.activeCriteria(),
          finalGrade: this.calculatedGrade(),
          generalFeedback: this.feedbackInput(),
          submittedAt: new Date()
      });
  }

  // Formatting helpers specific to this tab
  getGradeBorderColor(grade: number): string {
    if (grade >= 9) return 'border-emerald-500 bg-emerald-50/30';
    if (grade >= 7) return 'border-indigo-500 bg-indigo-50/30';
    if (grade >= 5) return 'border-amber-500 bg-amber-50/30';
    return 'border-red-500 bg-red-50/30';
  }

  getGradeGradient(grade: number): string {
     if (grade >= 9) return 'bg-gradient-to-r from-emerald-400 to-green-500';
     if (grade >= 7) return 'bg-gradient-to-r from-indigo-400 to-blue-500';
     if (grade >= 5) return 'bg-gradient-to-r from-amber-400 to-orange-500';
     return 'bg-gradient-to-r from-red-500 to-rose-600';
  }

  getGradeLabel(grade: number): string {
      if (grade >= 9.5) return 'Exceptional Performance';
      if (grade >= 8.5) return 'Very Good Work';
      if (grade >= 7.0) return 'Good / Satisfactory';
      if (grade >= 5.0) return 'Sufficient / Passable';
      return 'Insufficient / Fail';
  }
}