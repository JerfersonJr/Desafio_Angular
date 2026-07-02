import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  standalone: false 
})

export class DashboardComponent implements OnInit {
  menuAberto: boolean = false;
  veiculos: any[] = [];
  veiculoSelecionado: any = null; 
  dadosTabela: any = null;       
  vinDigitadoManual: string = ''; 

  constructor(
    private http: HttpClient, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.buscarDadosDaAPI();
  }

  buscarDadosDaAPI() {
    this.http.get<any>('http://localhost:3001/vehicles').subscribe({
      next: (resposta) => {
        this.veiculos = resposta.vehicles || []; 
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao conectar com a API da Ford:', err);
      }
    });
  }

  atualizarCarroNaTela() {
    if (!this.veiculoSelecionado) {
      this.dadosTabela = null;
      this.vinDigitadoManual = '';
      return;
    }

    let vinDoCarro = '';
    switch (this.veiculoSelecionado.vehicle) {
      case 'Ranger': vinDoCarro = '2FRHDUYS2Y63NHD22454'; break;
      case 'Mustang': vinDoCarro = '2RFAASDY54E4HDU34874'; break;
      case 'Territory': vinDoCarro = '2FRHDUYS2Y63NHD22455'; break;
      case 'Bronco Sport': vinDoCarro = '2RFAASDY54E4HDU34875'; break;
    }

    this.vinDigitadoManual = vinDoCarro; 
    this.buscarDadosDoVinNoBackend(vinDoCarro);
  }

  buscarPorVin() {
    const vin = this.vinDigitadoManual?.trim();

    if (!vin) {
      this.veiculoSelecionado = null;
      this.dadosTabela = null;
      return;
    }

    let nomeDoCarro = '';
    if (vin === '2FRHDUYS2Y63NHD22454') nomeDoCarro = 'Ranger';
    else if (vin === '2RFAASDY54E4HDU34874') nomeDoCarro = 'Mustang';
    else if (vin === '2FRHDUYS2Y63NHD22455') nomeDoCarro = 'Territory';
    else if (vin === '2RFAASDY54E4HDU34875') nomeDoCarro = 'Bronco Sport';

    const carroEncontrado = this.veiculos.find(c => c.vehicle.toLowerCase() === nomeDoCarro.toLowerCase());

    if (carroEncontrado) {
      this.veiculoSelecionado = carroEncontrado; 
      this.buscarDadosDoVinNoBackend(vin);       
    } else {
      alert('Código VIN não encontrado no sistema Ford!');
      this.veiculoSelecionado = null;
      this.dadosTabela = null;
    }
  }

  private buscarDadosDoVinNoBackend(vin: string) {
    this.http.post('http://localhost:3001/vehicleData', { vin }).subscribe({
      next: (dadosDaApi) => {
        this.dadosTabela = dadosDaApi;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao buscar detalhes do veículo:', err);
        this.dadosTabela = null;
      }
    });
  }

  alternarMenu() { this.menuAberto = !this.menuAberto; }
  efetuarLogout() {
  
  sessionStorage.removeItem('usuarioLogado');
  sessionStorage.clear(); 
  
  this.router.navigate(['/login']);
}
}