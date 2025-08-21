import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { UserService } from '../../services/user';
import { User } from '../../models/user.model/user.model';
import { FilterUsersPipe } from '../../pipes/filter-users-pipe';
import { FormatNamePipe } from '../../pipes/format-name-pipe';
import { EvenHighlightDirective } from '../../components/directives-attribute/even-highlight.directive';

@Component({
  selector: 'app-user-list',
  standalone: true,
  styleUrls: ['./user-list.scss'],
  imports: [CommonModule, RouterModule, FormsModule, FilterUsersPipe, FormatNamePipe, EvenHighlightDirective],
  template: `
    <div class="home-container">
      <h2>Usuarios</h2>
      <div class="controls">
        <input placeholder="Buscar por nombre o email" [(ngModel)]="filterText" />
        <a routerLink="/add-user">+ Añadir usuario</a>
      </div>

      <div *ngIf="loading">Cargando usuarios...</div>
      <div *ngIf="users.length === 0">No hay usuarios.</div>

      <ul class="user-list">
        <ng-container *ngIf="(users | filterUsers:filterText).length > 0; else noUsers">
        <li *ngFor="let user of users | filterUsers:filterText | slice:(page-1)*pageSize:(page*pageSize)"
            [appEvenHighlight]="user.id">

          <img [src]="avatarUrl(user)" alt="avatar" width="48" height="48" />
          <div class="info">
            <div class="name">{{ user.name | formatName }}</div>
            <div class="email">{{ user.email | lowercase }}</div>
            <div class="id">ID: {{ user.id }}</div>
          </div>
          <div class="actions">
            <button [routerLink]="['/users', user.id]">Detalle</button>
            <button (click)="onDelete(user)">Eliminar</button>
          </div>
        </li>
          </ng-container>
      </ul>
        <ng-template #noUsers>
          <p>No hay usuarios</p>
        </ng-template>
      <div class="pager" *ngIf="(users | filterUsers:filterText).length > pageSize">
        <button (click)="prev()" [disabled]="page===1">Anterior</button>
        <span>{{page}}</span>
        <button (click)="next()" [disabled]="page*pageSize >= (users | filterUsers:filterText).length">Siguiente</button>
      </div>
    </div>
  `
})
export class UserList implements OnInit {
  users: User[] = [];
  loading = false;
  filterText = '';
  page = 1;
  pageSize = 5;

  constructor(private userSvc: UserService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.userSvc.getUsers().subscribe({
      next: users => { this.users = users; this.loading = false; },
      error: err => { console.error(err); this.loading = false; }
    });
  }

  avatarUrl(u: User) {
    const id = u.id ?? Math.floor(Math.random() * 70) + 1;
    return `https://i.pravatar.cc/150?img=${id}`;
  }

  onDelete(user: User) {
    if (!user.id) return;
    if (!confirm(`¿Eliminar a ${user.name}?`)) return;
    this.userSvc.deleteUser(user.id).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.id !== user.id);
        alert('Usuario eliminado (simulado).');
      },
      error: err => console.error(err)
    });
  }

  prev() { if (this.page > 1) this.page--; }
  next() { this.page++; }
}
