import { Component, input, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThesisService, ThesisTask, Thesis } from '../../services/thesis.service';
import { ConfirmationDialogService } from '../../services/confirmation-dialog.service';
import { UserAvatarComponent } from '../atoms/user-avatar.component';
import { EmptyStateComponent } from '../ui/empty-state.component';

@Component({
  selector: 'app-tasks-tab',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, UserAvatarComponent, EmptyStateComponent],
  template: `
    <div class="space-y-6">
      <!-- Header / Add Task -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h3 class="text-lg font-bold text-slate-800">Tasks & Deadlines</h3>
           <p class="text-sm text-slate-500">Manage progress and deliverables.</p>
        </div>

        @if (canManage()) {
          <button (click)="showAddForm.set(!showAddForm())" class="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-lg hover:bg-indigo-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" [class.rotate-45]="showAddForm()" class="transition-transform"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
            {{ showAddForm() ? 'Cancel' : 'Add Task' }}
          </button>
        }
      </div>

      <!-- Add Task Form -->
      @if (showAddForm()) {
        <div class="bg-indigo-50/50 rounded-xl p-4 border border-indigo-100 animate-fade-in-down">
           <div class="flex flex-col gap-3">
             <input 
               type="text" 
               [(ngModel)]="newTaskText" 
               placeholder="Task description..." 
               class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
               (keyup.enter)="addTask()"
             >
             <div class="flex items-center gap-3">
             <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <input 
                  type="date" 
                  [(ngModel)]="newTaskDeadline" 
                  class="pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-sm text-slate-600 shadow-sm hover:border-slate-300 transition-colors w-full sm:w-auto"
                >
             </div>
                <button (click)="addTask()" [disabled]="!newTaskText()" class="ml-auto px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed">
                  Assign Task
                </button>
             </div>
           </div>
        </div>
      }

      <!-- Task List -->
      <div class="space-y-3">
        @for (task of sortedTasks(); track task.id) {
          <div class="group flex items-start gap-3 p-3 rounded-xl border transition-all hover:shadow-sm"
               [class.bg-slate-50]="task.status === 'DONE'"
               [class.border-slate-200]="task.status === 'DONE'"
               [class.bg-white]="task.status !== 'DONE'"
               [class.border-slate-200]="task.status !== 'DONE' && !isOverdue(task)"
               [class.border-red-200]="task.status !== 'DONE' && isOverdue(task)"
               [class.bg-red-50]="task.status !== 'DONE' && isOverdue(task)">
            
            <!-- Status Badge -->
            <button (click)="cycleStatus(task)" class="mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide transition-colors shrink-0"
              [class.bg-slate-100]="task.status === 'TODO'"
              [class.text-slate-600]="task.status === 'TODO'"
              [class.bg-blue-100]="task.status === 'IN_PROGRESS'"
              [class.text-blue-700]="task.status === 'IN_PROGRESS'"
              [class.bg-emerald-100]="task.status === 'DONE'"
              [class.text-emerald-700]="task.status === 'DONE'">
              {{ task.status.replace('_', ' ') }}
            </button>
            
            <div class="flex-1">
              <p class="text-sm font-medium transition-colors" [class.text-slate-500]="task.status === 'DONE'" [class.line-through]="task.status === 'DONE'" [class.text-slate-800]="task.status !== 'DONE'">
                {{ task.text }}
              </p>
              
              <div class="flex items-center gap-3 mt-1.5">
                @if (task.deadline) {
                  <span class="text-xs flex items-center gap-1" 
                    [class.text-red-600]="task.status !== 'DONE' && isOverdue(task)"
                    [class.font-medium]="task.status !== 'DONE' && isOverdue(task)"
                    [class.text-slate-400]="task.status === 'DONE' || !isOverdue(task)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {{ task.deadline | date:'mediumDate' }}
                  </span>
                }
                
                @if (canManage()) {
                  <button (click)="delete(task.id)" class="opacity-0 group-hover:opacity-100 text-xs text-slate-400 hover:text-red-500 transition-all ml-auto">
                    Delete
                  </button>
                }
              </div>
            </div>
          </div>
        } @empty {
          <app-empty-state 
             title="No tasks assigned" 
             message="Keep track of your progress by adding tasks relative to your thesis."
             [actionLabel]="canManage() ? 'Add First Task' : undefined"
             (action)="showAddForm.set(true)"
          />
        }
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-down {
      animation: fadeInDown 0.2s ease-out forwards;
    }
  `]
})
export class TasksTabComponent {
  thesis = input.required<Thesis>();
  currentUserRole = input.required<'COORDINATOR' | 'RESEARCHER' | 'STUDENT'>();

  private thesisService = inject(ThesisService);
  private confirmationService = inject(ConfirmationDialogService);

  showAddForm = signal(false);
  newTaskText = signal('');
  newTaskDeadline = signal('');

  canManage = computed(() =>
    this.currentUserRole() === 'COORDINATOR' || this.currentUserRole() === 'RESEARCHER'
  );

  sortedTasks = computed(() => {
    const statusOrder = { 'TODO': 0, 'IN_PROGRESS': 1, 'DONE': 2 };
    return this.thesis().tasks.slice().sort((a, b) => {
      const statusA = statusOrder[a.status];
      const statusB = statusOrder[b.status];

      if (statusA === statusB) {
        // Sort by deadline if available, otherwise by assignedAt
        const dateA = a.deadline ? new Date(a.deadline).getTime() : new Date(a.assignedAt).getTime();
        const dateB = b.deadline ? new Date(b.deadline).getTime() : new Date(b.assignedAt).getTime();
        return dateA - dateB;
      }
      return statusA - statusB;
    });
  });

  isOverdue(task: ThesisTask) {
    if (!task.deadline) return false;
    return new Date(task.deadline).getTime() < Date.now();
  }

  addTask() {
    if (!this.newTaskText()) return;

    const deadline = this.newTaskDeadline() ? new Date(this.newTaskDeadline()) : undefined;
    this.thesisService.addTask(this.thesis().id, this.newTaskText(), deadline);

    this.newTaskText.set('');
    this.newTaskDeadline.set('');
    this.showAddForm.set(false);
  }

  cycleStatus(task: ThesisTask) {
    const nextStatus: ThesisTask['status'] =
      task.status === 'TODO' ? 'IN_PROGRESS' :
        task.status === 'IN_PROGRESS' ? 'DONE' : 'TODO';

    this.thesisService.updateTaskStatus(this.thesis().id, task.id, nextStatus);
  }

  delete(taskId: string) {
    this.confirmationService.confirm({
      title: 'Delete Task',
      message: 'Are you sure you want to delete this task? This action cannot be undone.',
      confirmText: 'Delete',
      type: 'danger'
    }).then(confirmed => {
      if (confirmed) {
        this.thesisService.deleteTask(this.thesis().id, taskId);
      }
    });
  }
}
