import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'info' | 'error' | 'warning';

export interface AppNotification {
  id: string;
  message: string;
  type: NotificationType;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  readonly notifications = signal<AppNotification[]>([]);

  show(message: string, type: NotificationType = 'info') {
    const id = Math.random().toString(36).substr(2, 9);
    const notification: AppNotification = { id, message, type };

    this.notifications.update(current => [...current, notification]);

    // Auto-dismiss after 3 seconds

  }

  remove(id: string) {
    this.notifications.update(current => current.filter(n => n.id !== id));
  }
}