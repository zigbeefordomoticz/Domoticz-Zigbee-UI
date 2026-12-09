import { describe, expect, it } from 'vitest';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  it('queues success, error and warning toasts with their title', () => {
    const service = new ToastService();

    service.success('Saved');
    service.error('Failed', 'Backend error');
    service.warning('Careful');

    expect(service.toasts().map(({ type, message, title }) => ({ type, message, title }))).toEqual([
      { type: 'success', message: 'Saved', title: undefined },
      { type: 'error', message: 'Failed', title: 'Backend error' },
      { type: 'warning', message: 'Careful', title: undefined }
    ]);
  });

  it('does not show a message that is already on screen', () => {
    const service = new ToastService();

    service.success('Saved');
    service.error('Saved', 'Other title');

    expect(service.toasts()).toHaveLength(1);
  });

  it('shows the same message again once the first one is gone', () => {
    const service = new ToastService();
    service.success('Saved');

    service.remove(service.toasts()[0]);
    service.success('Saved');

    expect(service.toasts()).toHaveLength(1);
  });

  it('turns a non-string message into text', () => {
    const service = new ToastService();

    service.error(undefined as unknown as string);
    service.error(404 as unknown as string);

    expect(service.toasts().map(toast => toast.message)).toEqual(['', '404']);
  });
});
