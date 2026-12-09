import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastService } from '@app/core/toast.service';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ShellModule } from '../shell.module';
import { TOAST_DELAY } from './toasts.component';

@Component({
  template: '<app-toasts></app-toasts>',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ShellModule]
})
class HostComponent {}

describe('ToastsComponent', () => {
  afterEach(() => vi.useRealTimers());

  const render = () => {
    // No fade: the closing transition then ends at once (jsdom runs no CSS transitions).
    TestBed.inject(NgbConfig).animation = false;
    const fixture = TestBed.createComponent(HostComponent);
    const service = TestBed.inject(ToastService);
    const toasts = () => [...fixture.nativeElement.querySelectorAll('ngb-toast')] as HTMLElement[];
    return { fixture, service, toasts };
  };

  it('draws each toast with its colour, icon, title and message', () => {
    const { fixture, service, toasts } = render();

    service.error('Failed', 'Backend error');
    service.success('Saved');
    fixture.detectChanges();

    const [error, success] = toasts();
    expect(error.classList).toContain('app-toast-error');
    expect(error.getAttribute('role')).toBe('alert');
    expect(error.querySelector('.fa-circle-xmark')).not.toBeNull();
    expect(error.textContent).toContain('Backend error');
    expect(error.textContent).toContain('Failed');
    expect(success.classList).toContain('app-toast-success');
  });

  it('closes a toast when it is clicked', () => {
    const { fixture, service, toasts } = render();
    service.success('Saved');
    fixture.detectChanges();

    toasts()[0].click();
    fixture.detectChanges();

    expect(service.toasts()).toHaveLength(0);
    expect(toasts()).toHaveLength(0);
  });

  it('goes after the delay, but not while the pointer is on it', () => {
    vi.useFakeTimers();
    const { fixture, service, toasts } = render();
    service.success('Saved');
    fixture.detectChanges();

    toasts()[0].dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    vi.advanceTimersByTime(TOAST_DELAY * 2);
    expect(service.toasts()).toHaveLength(1);

    toasts()[0].dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    vi.advanceTimersByTime(TOAST_DELAY);
    fixture.detectChanges();
    expect(service.toasts()).toHaveLength(0);
  });
});
