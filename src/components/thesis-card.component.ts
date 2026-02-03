import { Component, input, output, computed } from '@angular/core';
import { Thesis, UserRole } from '../services/thesis.service';
import { BadgeComponent } from './ui/badge.component';
import { UserAvatarComponent } from './atoms/user-avatar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-thesis-card',
  standalone: true,
  imports: [BadgeComponent, UserAvatarComponent, CommonModule],
  template: `
    <div (click)="select.emit(thesis().id)" class="cursor-pointer group h-full bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-100 transition-all duration-300 flex flex-col relative overflow-hidden">
      <!-- Decorator line -->
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <!-- Header -->
      <div class="flex justify-between items-start mb-4">
        <div class="flex gap-2 items-center flex-wrap">
            <app-badge [label]="thesis().type" color="blue" />
            <app-badge [label]="statusLabel()" [color]="statusColor()" />
        </div>
      </div>

      <!-- Content -->
      <h3 class="text-lg font-bold text-slate-800 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
        {{ thesis().title }}
      </h3>
      
      <p class="text-slate-500 text-sm mb-4 line-clamp-3 flex-grow">
        {{ thesis().description }}
      </p>

      <!-- Tags -->
      @if (thesis().tags.length) {
        <div class="flex flex-wrap gap-2 mb-4">
            @for (tag of thesis().tags; track tag) {
                <span class="text-[10px] uppercase font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{{ tag }}</span>
            }
        </div>
      }

      <!-- Meta Info -->
      <div class="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
        <div class="flex items-center gap-2">
            <app-user-avatar [name]="thesis().proposerName" [size]="'sm'" [bgColor]="'bg-indigo-50'" [textColor]="'text-indigo-600'" />
            <div class="text-xs text-slate-500 truncate max-w-[150px]">
                <p class="font-medium text-slate-700 truncate">{{ thesis().proposerName }}</p>
                <p>{{ thesis().proposerRole === 'RESEARCHER' ? 'Researcher' : 'Coordinator' }}</p>
            </div>
        </div>
      </div>

      <!-- Student Actions -->
      @if (viewerRole() === 'STUDENT' && thesis().status === 'OPEN') {
        <div class="mt-4" (click)="$event.stopPropagation()">
            <button (click)="openApply.emit(thesis().id)" 
                class="w-full py-2.5 px-4 bg-indigo-50 text-indigo-700 font-medium rounded-xl hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2">
                <span>Apply for Topic</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
        </div>
      }

      <!-- Coordinator/Researcher Actions -->
      @if ((viewerRole() === 'COORDINATOR' || viewerRole() === 'RESEARCHER') && thesis().status === 'PENDING') {
         <div class="mt-4 bg-amber-50 rounded-xl p-3 border border-amber-100" (click)="$event.stopPropagation()">
            <p class="text-xs font-medium text-amber-800 mb-2">Application from:</p>
            <div class="flex items-center gap-2 mb-3">
                <app-user-avatar [name]="thesis().candidateName!" [size]="'sm'" [bgColor]="'bg-amber-200'" [textColor]="'text-amber-800'" />
                <span class="text-sm text-amber-900 font-medium">{{ thesis().candidateName }}</span>
            </div>
            
            @if (thesis().candidateMotivation) {
                <div class="mb-3 p-2 bg-white/50 rounded border border-amber-100 text-xs text-amber-900 italic line-clamp-2">
                    "{{ thesis().candidateMotivation }}"
                </div>
            }

            <div class="flex gap-2">
                <button (click)="reject.emit(thesis().id)" class="flex-1 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Reject</button>
                <button (click)="accept.emit(thesis().id)" class="flex-1 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Accept</button>
            </div>
         </div>
      }

      <!-- Proposed Thesis Actions (For Coordinators/Researchers) -->
      @if ((viewerRole() === 'COORDINATOR' || viewerRole() === 'RESEARCHER') && thesis().status === 'PROPOSED') {
         <div class="mt-4 bg-purple-50 rounded-xl p-3 border border-purple-100" (click)="$event.stopPropagation()">
            <p class="text-xs font-medium text-purple-800 mb-2">Student Proposal</p>
            <div class="flex items-center gap-2 mb-3">
                <app-user-avatar [name]="thesis().candidateName!" [size]="'sm'" [bgColor]="'bg-purple-200'" [textColor]="'text-purple-800'" />
                <span class="text-sm text-purple-900 font-medium">{{ thesis().candidateName }}</span>
            </div>
            
            <button (click)="acceptProposal.emit(thesis().id)" class="w-full py-2 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                Accept Supervision
            </button>
         </div>
      }

      @if (['IN_PROGRESS', 'FINISHED', 'ASSIGNED'].includes(thesis().status)) {
         <div class="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p class="text-xs text-emerald-800 font-medium truncate">Assigned to {{ thesis().candidateName }}</p>
         </div>
      }
    </div>
  `
})
export class ThesisCardComponent {
  thesis = input.required<Thesis>();
  viewerRole = input.required<UserRole>();

  select = output<string>();
  openApply = output<string>();
  accept = output<string>();
  reject = output<string>();
  acceptProposal = output<string>();

  statusLabel = computed(() => {
    switch (this.thesis().status) {
      case 'OPEN': return 'Open';
      case 'PENDING': return 'Pending';
      case 'IN_PROGRESS': return 'In Progress';
      case 'FINISHED': return 'Finished';
      case 'PROPOSED': return 'Student Proposal';
      default: return 'Closed';
    }
  });

  statusColor = computed(() => {
    switch (this.thesis().status) {
      case 'OPEN': return 'green';
      case 'PENDING': return 'yellow';
      case 'IN_PROGRESS': return 'blue';
      case 'FINISHED': return 'gray';
      case 'PROPOSED': return 'purple';
      default: return 'gray';
    }
  });
}