import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BillsService } from '../../servicebills';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';


  errorMessage = signal('');


  loading = signal(false);

  constructor(
    private service: BillsService,
    private router: Router,
  ) {}

  get formValid(): boolean {
    return this.username.trim().length > 0 && this.password.trim().length > 0;
  }


  onLogin(): void {
    if (!this.formValid) return;

    this.loading.set(true);
    this.errorMessage.set('');

    this.service.login(this.username.trim(), this.password.trim()).subscribe({
      next: (success) => {
        this.loading.set(false);
        if (success) {
          this.router.navigate(['/gastos']);
        } else {
          this.errorMessage.set('Usuario o contraseña incorrectos.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Error de conexión con el servidor.');
      },
    });
  }
}
