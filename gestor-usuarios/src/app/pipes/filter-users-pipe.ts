import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../models/user.model/user.model';

@Pipe({
  standalone: true,
  name: 'filterUsers'
})
export class FilterUsersPipe implements PipeTransform {
  transform(users: User[] | null, term: string): User[] {
    if (!users) return [];
    if (!term) return users;
    const t = term.toLowerCase();
    return users.filter(u =>
      (u.name ?? '').toLowerCase().includes(t) ||
      (u.email ?? '').toLowerCase().includes(t)
    );
  }
}
