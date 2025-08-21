import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService } from '../../services/user';
import { FormatNamePipe } from '../../pipes/format-name-pipe';
import { User } from '../../models/user.model/user.model';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  
  imports: [CommonModule, RouterModule, FormatNamePipe],
  template: `
<div class="user-detail-card" *ngIf="!loading && user; else loadingTpl">
      <h2>{{ user.name | formatName  }}</h2>
      <img class="avatar" [src]="'https://i.pravatar.cc/200?img=' + (user.id || 1)" alt="avatar">

      <div class="info">
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Teléfono:</strong> {{ user.phone || '-' }}</p>
        <p><strong>Empresa:</strong> {{ user.company?.name || '-' }}</p>
      </div>

      <div class="actions">
        <a routerLink="/users" class="btn back">⬅ Volver</a>
        <a [routerLink]="['/users', user.id, 'edit']" class="btn edit">✏ Editar</a>
      </div>
    </div>

    <ng-template #loadingTpl>
      <p *ngIf="loading">⏳ Cargando usuario...</p>
      <p *ngIf="!loading">❌ Usuario no encontrado.</p>
    </ng-template>
  `,
   styleUrls: ['./user-detail.scss']
})
export class UserDetail implements OnInit {
  user?: User;
  loading = true;

  constructor(private route: ActivatedRoute, private userSvc: UserService) {}

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    const id = idStr ? Number(idStr) : null;
    if (id) {
      this.userSvc.getUser(id).subscribe({
        next: u => { this.user = u; this.loading = false; },
        error: err => { console.error(err); this.loading = false; }
      });
    } else {
      this.loading = false;
    }
  }
}
