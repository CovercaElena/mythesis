import { Component, input, output, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ThesisService, Thesis, ThesisEvaluation } from '../services/thesis.service';
import { ConfirmationDialogService } from '../services/confirmation-dialog.service';
import { BadgeComponent } from './ui/badge.component';
import { UserAvatarComponent } from './atoms/user-avatar.component';
import { TimelineItemComponent } from './molecules/timeline-item.component';
import { WorkspaceTabComponent } from './organisms/workspace-tab.component';
import { ChatTabComponent } from './organisms/chat-tab.component';
import { EvaluationTabComponent } from './organisms/evaluation-tab.component';
import { TasksTabComponent } from './organisms/tasks-tab.component';

@Component({
  selector: 'app-thesis-detail',
  standalone: true,
  imports: [
    CommonModule,
    BadgeComponent,
    UserAvatarComponent,
    TimelineItemComponent,
    WorkspaceTabComponent,
    ChatTabComponent,
    EvaluationTabComponent,
    TasksTabComponent,
    DatePipe
  ],
  template: `
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)]">
      
      <!-- Top Bar: Header & Actions -->
      <div class="px-4 py-3 md:px-6 md:py-4 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row md:justify-between md:items-start shrink-0 gap-4">
        <div>
           <button (click)="back.emit()" class="text-sm text-slate-500 hover:text-indigo-600 mb-2 flex items-center gap-1 transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
             Back to Dashboard
           </button>
           <h2 class="text-xl md:text-2xl font-bold text-slate-800 leading-tight">{{ thesis().title }}</h2>
           <div class="flex flex-wrap gap-2 mt-2">
             <app-badge [label]="thesis().type" color="blue" />
             <app-badge [label]="statusLabel()" [color]="statusColor()" />
           </div>
        </div>
        
        <!-- Coordinator Controls for Timeline -->
        @if (canManage() && thesis().status === 'IN_PROGRESS' && !isDefenseFinished()) {
          <div class="flex items-center justify-between md:flex-col md:items-end gap-2 w-full md:w-auto mt-2 md:mt-0 bg-white md:bg-transparent p-3 md:p-0 rounded-lg border md:border-0 border-slate-200">
            <p class="text-xs text-slate-500 font-medium md:font-normal">Stage: <span class="text-slate-800 md:text-slate-500 font-bold md:font-normal">{{ currentStage() }}</span></p>
            <button (click)="advanceStage()" class="px-3 py-1.5 md:px-4 md:py-2 bg-indigo-600 text-white text-xs md:text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm whitespace-nowrap">
              Advance Stage
            </button>
          </div>
        }
      </div>

      <!-- Main Layout -->
      <div class="flex flex-1 overflow-hidden relative">
        
        <!-- LEFT: Sidebar (Timeline & Meta) - Desktop Only -->
        <div class="hidden md:block w-1/3 min-w-[300px] max-w-sm border-r border-slate-200 bg-white overflow-y-auto p-6">
           <ng-container *ngTemplateOutlet="overviewContent"></ng-container>
        </div>

        <!-- RIGHT: Tabs Content -->
        <div class="flex-1 flex flex-col bg-slate-50/30 w-full">
           
           <!-- Tab Nav -->
           <div class="flex border-b border-slate-200 bg-white overflow-x-auto hide-scrollbar">
             <!-- Mobile Only: Overview Tab -->
             <button (click)="activeTab.set('overview')" 
                class="md:hidden px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap"
                [class.border-indigo-600]="activeTab() === 'overview'"
                [class.text-indigo-600]="activeTab() === 'overview'"
                [class.border-transparent]="activeTab() !== 'overview'">
                Overview
             </button>

             <button (click)="activeTab.set('workspace')" 
                class="px-4 md:px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap"
                [class.border-indigo-600]="activeTab() === 'workspace'"
                [class.text-indigo-600]="activeTab() === 'workspace'"
                [class.border-transparent]="activeTab() !== 'workspace'">
                Workspace
             </button>
             <button (click)="activeTab.set('chat')" 
                class="px-4 md:px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap"
                [class.border-indigo-600]="activeTab() === 'chat'"
                [class.text-indigo-600]="activeTab() === 'chat'"
                [class.border-transparent]="activeTab() !== 'chat'">
                Chat
             </button>
             <button (click)="activeTab.set('tasks')" 
                class="px-4 md:px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap"
                [class.border-indigo-600]="activeTab() === 'tasks'"
                [class.text-indigo-600]="activeTab() === 'tasks'"
                [class.border-transparent]="activeTab() !== 'tasks'">
                Tasks
             </button>
             <button (click)="activeTab.set('evaluation')" 
                class="px-4 md:px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap"
                [class.border-indigo-600]="activeTab() === 'evaluation'"
                [class.text-indigo-600]="activeTab() === 'evaluation'"
                [class.border-transparent]="activeTab() !== 'evaluation'">
                Evaluation
             </button>
           </div>

           <!-- Content Area -->
           <div class="flex-1 overflow-y-auto p-4 md:p-6">
             
             @if (activeTab() === 'overview') {
                <div class="md:hidden">
                    <ng-container *ngTemplateOutlet="overviewContent"></ng-container>
                </div>
             }

             @if (activeTab() === 'workspace') {
                <app-workspace-tab 
                    [thesis]="thesis()" 
                    [isAssigned]="isAssignedOrCompleted()"
                    (upload)="onUpload($event)"
                    (generateRequest)="generateRequest()"
                />
             }

             @if (activeTab() === 'chat') {
                <app-chat-tab 
                    [thesis]="thesis()" 
                    [currentUserId]="currentUser().id" 
                    [isAssigned]="isAssignedOrCompleted()"
                    (sendMessage)="sendMsg($event)"
                />
             }

             @if (activeTab() === 'tasks') {
                <app-tasks-tab 
                    [thesis]="thesis()" 
                    [currentUserRole]="currentUser().role"
                />
             }

             @if (activeTab() === 'evaluation') {
                <app-evaluation-tab
                    [thesis]="thesis()"
                    [canManage]="canManage()"
                    [isAssigned]="isAssignedOrCompleted()"
                    [isDefenseFinished]="isDefenseFinished()"
                    [pendingMessage]="pendingMessage()"
                    (saveEvaluation)="submitGrade($event)"
                />
             }

           </div>
        </div>
      </div>
    </div>

    <!-- Reusable Template for Sidebar/Overview Tab -->
    <ng-template #overviewContent>
        <h3 class="font-bold text-slate-800 mb-4">Project Timeline</h3>
        <div class="space-y-6 relative pl-2">
            <!-- Vertical Line -->
            <div class="absolute left-[15px] top-2 bottom-2 w-0.5 bg-slate-100"></div>

            @for (event of thesis().timeline; track event.stage) {
            <app-timeline-item [event]="event" />
            }
        </div>

        <div class="mt-8 pt-6 border-t border-slate-100">
            <h3 class="font-bold text-slate-800 mb-3">Team</h3>
            <div class="space-y-3">
            <div class="flex items-center gap-3">
                <app-user-avatar [name]="thesis().proposerName" [size]="'md'" [bgColor]="'bg-indigo-100'" [textColor]="'text-indigo-700'" />
                <div>
                    <p class="text-sm font-medium">{{ thesis().proposerName }}</p>
                    <p class="text-xs text-slate-500">Coordinator</p>
                </div>
            </div>
            @if (thesis().candidateName) {
                <div class="flex items-center gap-3">
                    <app-user-avatar [name]="thesis().candidateName!" [size]="'md'" [bgColor]="'bg-amber-100'" [textColor]="'text-amber-700'" />
                    <div>
                        <p class="text-sm font-medium">{{ thesis().candidateName }}</p>
                        <p class="text-xs text-slate-500">Student</p>
                    </div>
                </div>
            }
            </div>
        </div>

        <div class="mt-8 pt-6 border-t border-slate-100 md:hidden">
            <h3 class="font-bold text-slate-800 mb-2">Description</h3>
            <p class="text-sm text-slate-600 leading-relaxed">{{ thesis().description }}</p>
            @if(thesis().tags.length) {
                <div class="flex flex-wrap gap-2 mt-4">
                    @for (tag of thesis().tags; track tag) {
                        <span class="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">{{ tag }}</span>
                    }
                </div>
            }
        </div>
    </ng-template>
  `
})
export class ThesisDetailComponent {
  thesis = input.required<Thesis>();
  back = output<void>();

  private thesisService = inject(ThesisService);
  private confirmationService = inject(ConfirmationDialogService);
  currentUser = this.thesisService.currentUser;

  // Add 'overview' to the allowed types
  activeTab = signal<'overview' | 'workspace' | 'chat' | 'evaluation' | 'tasks'>('overview');

  // Computed State
  canManage = computed(() => this.currentUser().id === this.thesis().proposerId);

  isAssignedOrCompleted = computed(() => ['IN_PROGRESS', 'FINISHED'].includes(this.thesis().status));

  isDefenseFinished = computed(() => {
    const defense = this.thesis().timeline.find(t => t.stage === 'DEFENSE');
    return defense?.status === 'COMPLETED';
  });

  currentStage = computed(() => {
    const active = this.thesis().timeline.find(e => e.status === 'IN_PROGRESS');
    return active ? this.formatStage(active.stage) : 'Completed';
  });

  statusLabel = computed(() => {
    const s = this.thesis().status;
    if (s === 'FINISHED') return 'Finished';
    if (s === 'IN_PROGRESS') return 'In Progress';
    return s.charAt(0) + s.slice(1).toLowerCase();
  });

  pendingMessage = computed(() => {
    if (!this.isDefenseFinished()) {
      return 'The evaluation process is only available after the Defense stage has been marked as completed.';
    }
    if (this.canManage()) {
      return 'The grading process has not started yet. Please finalize the evaluation.';
    }
    if (this.currentUser().id === this.thesis().candidateId) {
      return 'Your coordinator is currently grading your thesis. Check back soon for results.';
    }
    return 'Evaluation pending coordinator submission.';
  });

  constructor() {
    this.activeTab.set('workspace');
  }

  // Helpers
  formatStage(stage: string) {
    return stage.charAt(0) + stage.slice(1).toLowerCase();
  }

  statusColor() {
    switch (this.thesis().status) {
      case 'OPEN': return 'green';
      case 'IN_PROGRESS': return 'blue';
      case 'FINISHED': return 'gray';
      default: return 'gray';
    }
  }

  // Actions
  advanceStage() {
    this.thesisService.advanceTimeline(this.thesis().id);
  }

  generateRequest() {
    const content = `THESIS REGISTRATION FORM\n\n-------------------------\n\nStudent: ${this.thesis().candidateName}\nTopic: ${this.thesis().title}\nDate: ${new Date().toLocaleDateString()}\nStatus: APPROVED\n\n-------------------------\nSystem Generated`;
    const blob = new Blob([content], { type: 'text/plain' });
    const file = new File([blob], 'Thesis_Registration_Request.txt', { type: 'text/plain' });

    this.thesisService.addDocument(this.thesis().id, file, 'REQUEST', false);
  }

  onUpload(file: File) {
    this.thesisService.addDocument(this.thesis().id, file, 'REPORT', false);
  }

  sendMsg(text: string) {
    this.thesisService.sendMessage(this.thesis().id, text);
  }

  submitGrade(evaluation: ThesisEvaluation) {
    this.confirmationService.confirm({
      title: 'Finalize Grading',
      message: 'Are you sure? This will finalize the thesis grading and cannot be changed later.',
      confirmText: 'Submit Grade',
      type: 'warning'
    }).then(confirmed => {
      if (confirmed) {
        this.thesisService.submitEvaluation(this.thesis().id, evaluation);
      }
    });
  }
}