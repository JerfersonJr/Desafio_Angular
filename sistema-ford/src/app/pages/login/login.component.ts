import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FordService } from '../../services/ford.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false 
})
export class LoginComponent {
  usuario: string = '';
  senha: string = '';
  
  mensagemErro: string = '';

  constructor(
    private fordService: FordService,
    private router: Router
  ) {}

  efetuarLogin(): void {
    this.mensagemErro = '';

    if (!this.usuario || !this.senha) {
      this.mensagemErro = 'Por favor, preencha todos os campos.';
      return;
    }

    this.fordService.login(this.usuario, this.senha).subscribe({
      next: (res) => {
        sessionStorage.setItem('usuarioLogado', JSON.stringify(res));
        this.router.navigate(['/home']);
      },
      error: (err) => {
        if (err.error && err.error.message) {
          this.mensagemErro = err.error.message;
        } else {
          this.mensagemErro = 'Falha na comunicação com o servidor.';
        }
      }
    });
  }
}