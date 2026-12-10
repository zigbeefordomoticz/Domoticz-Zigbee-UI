import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nl2br',
  standalone: false
})
export class nl2brPipe implements PipeTransform {
  transform(value: string | null | undefined): string | null {
    return value ? value.replace(/\n/g, '<br/>') : null;
  }
}
