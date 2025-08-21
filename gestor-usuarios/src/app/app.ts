import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Header } from './layout/header/header';
import { User } from './models/user.model/user.model';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterModule, Header, Footer],
  template: `
<div class="app-container">
  <app-header
    [appTitle]="title"
    [currentUser]="currentUser()"
    (navigationClick)="onNavigation($event)"
    (logoutClick)="onHeaderLogout()"
  />
  <main class="main-content">
    <router-outlet />
  </main>
  <app-footer />
</div>
  `,
  styleUrl: './app.scss',
})

export class App {
  title = 'Avanade';
  currentUser = signal<User | null>(null);

  private router = inject(Router);


  onNavigation(section: string) {
    this.router.navigate([section]);
  }
  

  onHeaderLogout() {
    this.onLogout();
  }
  
  onLogout() {
    this.currentUser.set(null);
    console.log('Usuario cerró sesión');
    alert('Sesión cerrada correctamente 👋');
  }
  
}