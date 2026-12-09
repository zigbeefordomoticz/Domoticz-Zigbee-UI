import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
  title?: string;
}

/**
 * The short messages shown bottom right after an action (saved, failed, ...),
 * drawn by <app-toasts> with ng-bootstrap's NgbToast.
 *
 * Replaces ngx-toastr, which has no Angular 22 release (UI #406, #420), with
 * the same calls: success / error / warning(message, title?). Like the
 * ngx-toastr setup it replaces, a message already on screen is not shown a
 * second time, and each toast goes after 5 s.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);

  private lastId = 0;

  success(message: string, title?: string): void {
    this.show('success', message, title);
  }

  error(message: string, title?: string): void {
    this.show('error', message, title);
  }

  warning(message: string, title?: string): void {
    this.show('warning', message, title);
  }

  remove(toast: Toast): void {
    this.toasts.update(toasts => toasts.filter(shown => shown.id !== toast.id));
  }

  private show(type: ToastType, message: string, title?: string): void {
    const text = String(message ?? '');
    if (this.toasts().some(shown => shown.message === text)) {
      return;
    }
    this.toasts.update(toasts => [...toasts, { id: ++this.lastId, type, message: text, title }]);
  }
}
