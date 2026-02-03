import { Component, inject, OnInit, OnDestroy, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { NotificationService, AppNotification } from '../../services/notification.service';

@Component({
  selector: 'app-toast-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pointer-events-auto w-full max-w-sm bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden relative group"
         (mouseenter)="pauseTimer()" 
         (mouseleave)="resumeTimer()">
      
      <!-- Progress Bar -->
      <div class="absolute bottom-0 left-0 h-1 bg-slate-100 w-full">
        <div class="h-full transition-all ease-linear"
             [style.width.%]="progress()"
             [class]="progressColor"></div>
      </div>

      <div class="p-4 flex items-start gap-3">
        <!-- Icon -->
        <div class="shrink-0">
            @if (notification().type === 'success') {
                <div class="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
            } @else if (notification().type === 'error') {
                <div class="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                </div>
            } @else if (notification().type === 'warning') {
                <div class="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                </div>
            } @else {
                <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                </div>
            }
        </div>

        <div class="flex-1 pt-0.5">
           <p class="text-sm font-semibold text-slate-800 mb-0.5 capitalize">{{ notification().type }}</p>
           <p class="text-sm text-slate-500 leading-snug">{{ notification().message }}</p>
        </div>

        <button (click)="close()" class="text-slate-400 hover:text-slate-600 transition-colors p-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </div>
  `
})
export class ToastItemComponent implements OnInit, OnDestroy {
  notification = input.required<AppNotification>();
  private notificationService = inject(NotificationService);

  duration = 5000;
  remaining = 5000;
  startTime = 0;
  timerId: any;

  progress = signal(100);

  ngOnInit() {
    this.startTimer();
  }

  ngOnDestroy() {
    this.clearTimer();
  }

  startTimer() {
    this.startTime = Date.now();
    this.timerId = setInterval(() => {
      const elapsed = Date.now() - this.startTime;
      this.remaining = Math.max(0, this.duration - elapsed);
      this.progress.set((this.remaining / 5000) * 100);

      if (this.remaining <= 0) {
        this.close();
      }
    }, 16); // ~60fps
  }

  clearTimer() {
    if (this.timerId) clearInterval(this.timerId);
  }

  pauseTimer() {
    this.clearTimer();
    this.duration = this.remaining;
  }

  resumeTimer() {
    this.startTimer();
  }

  close() {
    this.clearTimer();
    this.notificationService.remove(this.notification().id);
  }

  get progressColor() {
    switch (this.notification().type) {
      case 'success': return 'bg-emerald-500';
      case 'error': return 'bg-red-500';
      case 'warning': return 'bg-amber-500';
      default: return 'bg-blue-500';
    }
  }
}

@Component({
  selector: 'app-notification-toast',
  standalone: true,
  imports: [CommonModule, ToastItemComponent],
  template: `
    <div class="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none p-4">
      @for (notification of notifications(); track notification.id) {
        <div [@slideIn]>
            <app-toast-item [notification]="notification" class="pointer-events-auto" />
        </div>
      }
    </div>
  `,
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px) scale(0.95)' }),
        animate('300ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateX(0) scale(1)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateX(20px) scale(0.95)' }))
      ])
    ])
  ]
})
export class NotificationToastComponent {
  private notificationService = inject(NotificationService);
  notifications = this.notificationService.notifications;
}