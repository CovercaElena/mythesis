import { Injectable, signal } from '@angular/core';

export interface ConfirmationOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class ConfirmationDialogService {
  private _isOpen = signal(false);
  private _options = signal<ConfirmationOptions>({
    title: 'Confirm Action',
    message: 'Are you sure?',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    type: 'warning'
  });
  
  private _resolve: ((value: boolean) => void) | null = null;

  // Public signals for the component to consume
  isOpen = this._isOpen.asReadonly();
  options = this._options.asReadonly();

  confirm(options: ConfirmationOptions): Promise<boolean> {
    this._options.set({
      confirmText: 'Confirm',
      cancelText: 'Cancel',
      type: 'warning',
      ...options
    });
    this._isOpen.set(true);

    return new Promise<boolean>((resolve) => {
      this._resolve = resolve;
    });
  }

  resolve(result: boolean) {
    this._isOpen.set(false);
    if (this._resolve) {
      this._resolve(result);
      this._resolve = null;
    }
  }
}
