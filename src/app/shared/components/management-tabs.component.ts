import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

/**
 * Tabs of the Management pages, under their key figures as on Admin and Network: Devices (/device) and Groups (/group).
 *
 * The two pages stay separate lazy-loaded modules; each shows these tabs with its own one marked active.
 */
@Component({
  selector: 'app-management-tabs',
  templateUrl: './management-tabs.component.html',
  styleUrls: ['../page-tabs.scss'],
  styles: ['.page-tabs { margin-top: 1rem; }'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManagementTabsComponent {
  @Input({ required: true }) active!: 'device' | 'group';

  readonly tabs: { path: 'device' | 'group'; label: string }[] = [
    { path: 'device', label: 'management.tabs.devices' },
    { path: 'group', label: 'management.tabs.groups' }
  ];
}
