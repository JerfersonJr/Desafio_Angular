import { Injectable } from '@angular/core';
import { CanActivate, CanMatch, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanMatch {

  constructor(private router: Router) {}

  canActivate(): boolean {
    return this.verificarAcesso();
  }

  canMatch(): boolean {
    return this.verificarAcesso();
  }

  private verificarAcesso(): boolean {
    const usuario = sessionStorage.getItem('usuarioLogado');

    if (usuario) {
      return true; 
    }

    this.router.navigate(['/login']);
    return false;
  }
}