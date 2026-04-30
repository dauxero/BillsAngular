import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BillsService } from '../../servicebills';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(
    private service: BillsService,
    private router: Router,
  ) {}

  onLogout(): void {
    this.service.logout();
    this.router.navigate(['/login']);
  }
}
