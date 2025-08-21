import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <section class="add-user-card">
      <h2>Añadir usuario</h2>
      <form (ngSubmit)="onSubmit()" #f="ngForm">
        <label>
          Nombre
          <input name="name" [(ngModel)]="model.name" required />
        </label>

        <label>
          Email
          <input name="email" [(ngModel)]="model.email" type="email" required />
        </label>

        <label>
          Teléfono
          <input name="phone" [(ngModel)]="model.phone" />
        </label>

        <div class="actions">
          <button type="submit" [disabled]="f.invalid" class="btn create">Crear</button>
          <button type="button" (click)="cancel()" class="btn cancel">Cancelar</button>
        </div>
      </form>
    </section>
  `,
  styleUrls: ['./add-user.scss']
})
export class AddUser{
  model: any = { name: '', email: '', phone: '' };

  constructor(private userSvc: UserService, private router: Router) {}

  onSubmit(): void {
    const toSend = { name: this.model.name, email: this.model.email, phone: this.model.phone };
    this.userSvc.addUser(toSend).subscribe({
      next: created => {
        alert('Usuario creado (simulado). ID: ' + (created.id ?? '(simulado)'));
        this.router.navigate(['/users']);
      },
      error: err => console.error(err)
    });
  }

  cancel() { this.router.navigate(['/users']); }
}
