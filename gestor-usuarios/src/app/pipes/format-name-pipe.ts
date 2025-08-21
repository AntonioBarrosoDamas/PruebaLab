import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: true,
  name: 'formatName'
})
export class FormatNamePipe implements PipeTransform {
  transform(fullName?: string): string {
    if (!fullName) return '';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return `Sr. ${parts[0]}`;
    const last = parts.pop();
    const first = parts.join(' ');
    return `Sr. ${last}, ${first}`;
  }
}
