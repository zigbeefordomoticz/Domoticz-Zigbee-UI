import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Toast, ToastService, ToastType } from '@app/core/toast.service';

/** Milliseconds a toast stays, as ngx-toastr's timeOut did. */
export const TOAST_DELAY = 5000;

const ICONS: Record<ToastType, string> = {
  success: 'fa-circle-check',
  error: 'fa-circle-xmark',
  warning: 'fa-triangle-exclamation'
};

/**
 * Draws ToastService's messages, bottom right, newest last. A toast goes after
 * 5 s, waits while the pointer is on it, and goes at once when clicked, as with
 * ngx-toastr's defaults.
 */
@Component({
  selector: 'app-toasts',
  templateUrl: './toasts.component.html',
  styleUrls: ['./toasts.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ToastsComponent {
  readonly delay = TOAST_DELAY;

  /** Toasts the pointer is on: their timer is stopped. */
  readonly paused = new Set<number>();

  constructor(readonly toastService: ToastService) {}

  icon(toast: Toast): string {
    return ICONS[toast.type];
  }

  close(toast: Toast): void {
    this.paused.delete(toast.id);
    this.toastService.remove(toast);
  }
}
