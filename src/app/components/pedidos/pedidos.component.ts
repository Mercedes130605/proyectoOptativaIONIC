import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase.config';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './pedidos.component.html',
  styleUrls: ['./pedidos.component.scss']
})

export class PedidosComponent implements OnInit {
  busqueda = '';
  pedidos: any[] = [];
  cargando = true;
  error = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarPedidos();
  }

  async cargarPedidos() {
    this.cargando = true;
    this.error = '';

    try {
      console.log('Conectando con Firebase...');

      const referencia = collection(db, 'pedidos');

      console.log('Consultando colección pedidos...');

      const resultado = await getDocs(referencia);

      this.pedidos = resultado.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
      }));

      console.log('Pedidos recibidos:', this.pedidos);
    } catch (error: any) {
      console.error('Error de Firebase:', error);

      this.error = error.message || 'No se pudieron cargar los pedidos.';
    } finally {
      this.cargando = false;

      this.cdr.detectChanges();

      console.log('Carga de pedidos finalizada');
    }
  }

  get pedidosFiltrados() {
    return this.pedidos.filter(pedido =>
      (pedido.numero || '').toLowerCase().includes(this.busqueda.toLowerCase()) ||
      (pedido.cliente || '').toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }

  async cambiarEstado(pedido: any, estado: string) {
    try {
      const referencia = doc(db, 'pedidos', pedido.id);

      await updateDoc(referencia, {
        estado: estado
      });

      pedido.estado = estado;

      console.log('Estado actualizado');

      this.cdr.detectChanges();
    } catch (error: any) {
      console.error('Error al cambiar estado:', error);
    }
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