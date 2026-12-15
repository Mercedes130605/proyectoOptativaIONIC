import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './pedidos.component.html',
  styleUrls: ['./pedidos.component.scss']
})
export class PedidosComponent {

  busqueda = '';

  pedidos = [
    {
      numero: 'RO-2026-001',
      cliente: 'Construcciones Alba',
      fecha: '15/12/2026',
      materiales: 'Viga IPE, Tubo 100',
      total: 3450,
      estado: 'Pendiente'
    },
    {
      numero: 'RO-2026-002',
      cliente: 'Metalúrgica Martín',
      fecha: '14/12/2026',
      materiales: 'Chapa inoxidable',
      total: 1250,
      estado: 'En preparación'
    },
    {
      numero: 'RO-2026-003',
      cliente: 'Obras del Sur',
      fecha: '13/12/2026',
      materiales: 'Hierro redondo',
      total: 890,
      estado: 'Asignado'
    },
    {
      numero: 'RO-2026-004',
      cliente: 'Reformas Sevilla',
      fecha: '12/12/2026',
      materiales: 'Tubos galvanizados',
      total: 2100,
      estado: 'Entregado'
    },
    {
      numero: 'RO-2026-005',
      cliente: 'Construcciones Vega',
      fecha: '11/12/2026',
      materiales: 'Chapas y perfiles',
      total: 4200,
      estado: 'Pendiente'
    }
  ];

  get pedidosFiltrados() {
    return this.pedidos.filter(pedido =>
      pedido.numero.toLowerCase().includes(this.busqueda.toLowerCase()) ||
      pedido.cliente.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }

  cambiarEstado(pedido: any, estado: string) {
    pedido.estado = estado;
  }

  get totalPendientes() {
    return this.pedidos.filter(p => p.estado === 'Pendiente').length;
  }

  get totalPreparacion() {
    return this.pedidos.filter(p => p.estado === 'En preparación').length;
  }

  get totalAsignados() {
    return this.pedidos.filter(p => p.estado === 'Asignado').length;
  }

  get totalEntregados() {
    return this.pedidos.filter(p => p.estado === 'Entregado').length;
  }

}