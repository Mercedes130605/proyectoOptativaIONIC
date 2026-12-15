import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-albaran',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './albaran.component.html',
  styleUrls: ['./albaran.component.scss']
})
export class AlbaranComponent {

  albaran = {
    numero: 'ALB-2026-007612',
    pedido: 'RO-2026-001',
    fecha: '15/12/2026',
    cliente: 'Construcciones Alba',
    direccion: 'Calle Industria, Sevilla',
    conductor: 'David Romero',
    matricula: '1234 ABC',
    entregado: true,
    pagado: false
  };

  productos = [
    {
      nombre: 'Viga IPE 200',
      descripcion: 'Perfil estructural de acero',
      cantidad: 24,
      precio: 42.50
    },
    {
      nombre: 'Tubo 100',
      descripcion: 'Tubo galvanizado',
      cantidad: 10,
      precio: 28.50
    },
    {
      nombre: 'Hierro redondo',
      descripcion: 'Barra de acero',
      cantidad: 15,
      precio: 12.30
    },
    {
      nombre: 'Chapa inoxidable',
      descripcion: 'Chapa de acero inoxidable',
      cantidad: 5,
      precio: 65.20
    }
  ];

  get total() {
    return this.productos.reduce(
      (suma, producto) =>
        suma + producto.cantidad * producto.precio,
      0
    );
  }

  imprimir() {
    window.print();
  }

  cambiarPago() {
    this.albaran.pagado = !this.albaran.pagado;
  }

  cambiarEntrega() {
    this.albaran.entregado = !this.albaran.entregado;
  }

}