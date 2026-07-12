import { Component, OnInit } from '@angular/core';
import { TitleCasePipe, NgFor, NgIf } from '@angular/common';
import { Casa } from '../../models/casa.model';
import { CasaService } from '../../service/casa.service';



@Component({
  selector: 'app-fraccionamiento',
  templateUrl: './fraccionamiento.component.html',
   standalone: true,
  styleUrls: ['./fraccionamiento.component.scss'],
  imports: [ NgFor,NgIf,TitleCasePipe]
})


export class FraccionamientoComponent implements OnInit {
  casas: Casa[] = [];
  casaSeleccionada?: Casa;

  constructor(private casaService: CasaService) {}

  ngOnInit(): void {
    this.casaService.obtenerCasas().subscribe({
      next: (data) => this.cargarCasas(data),
      error: (err) => console.error('Error al cargar casas:', err)
    });
  }

  seleccionarCasa(casa: Casa): void {
    this.casaSeleccionada = casa;
  }

  cargarCasas(data: Casa[]): void {
    // Genera 600 casas; rellena con "sin registro" las faltantes
    const totalCasas = 600;
    this.casas = Array.from({ length: totalCasas }, (_, i) => {
      const numero = (i + 1).toString();
      const encontrada = data.find(c => c.numeroCasa === numero);
      return encontrada || {
        _id: '',
        nombre: '',
        numeroCasa: numero,
        aportacion: 'sin registro',
        direccion: '',
        monto: 0,
        mesPago: 0
      };
    });
  }

  obtenerClaseCasa(estado: string): string {
    switch (estado) {
      case 'pagado': return 'casa pagado';
      case 'pendiente': return 'casa pendiente';
      default: return 'casa sin-registro';
    }
  }
}
