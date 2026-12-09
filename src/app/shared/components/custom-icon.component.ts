import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'shared-custom-icon',
  templateUrl: './custom-icon.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CustomIconComponent {
  @Input() iconName!: string;
}
