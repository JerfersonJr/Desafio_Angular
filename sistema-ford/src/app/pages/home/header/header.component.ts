import { Component, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: false
})
export class HeaderComponent {
  @Output() aoAlternarMenu = new EventEmitter<void>();
  constructor(private router: Router) {}
  @Output() aoDeslogar = new EventEmitter<void>();

  clicouHamburguer() { this.aoAlternarMenu.emit(); }
  clicouLogout() { sessionStorage.removeItem('usuarioLogado');
    sessionStorage.clear(); 

    this.router.navigate(['/login']); }
}