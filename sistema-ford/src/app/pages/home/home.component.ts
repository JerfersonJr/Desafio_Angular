import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false
})
export class HomeComponent {
  menuAberto: boolean = false;

  constructor(private router: Router) {}

  alternarMenu() {
    this.menuAberto = !this.menuAberto;
  }

  efetuarLogout() {
    this.router.navigate(['/login']);
  }
}