import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';

import {
  collection,
  getDocs
} from 'firebase/firestore';

import { db } from '../../firebase.config';

@Component({
  selector: 'app-albaran',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './albaran.component.html',
  styleUrls: ['./albaran.component.scss']
})

export class AlbaranComponent implements OnInit {
  albaran: any = null;
  productos: any[] = [];

  cargando = true;
  error = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarAlbaranes();
  }

  async cargarAlbaranes() {
    this.cargando = true;
    this.error = '';

    try {
      console.log('Conectando con Firebase...');

      const referencia = collection(db, 'albaranes');

      console.log('Consultando colección albaranes...');

      const resultado = await getDocs(referencia);

      const albaranes = resultado.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
      }));

      console.log('Albaranes recibidos:', albaranes);

      if (albaranes.length === 0) {
        this.albaran = null;
        this.productos = [];
      } else {
        // Cogemos el primer albarán recibido
        this.albaran = albaranes[0];

        // Recuperamos los productos del albarán
        this.productos = Array.isArray(this.albaran.productos)
          ? this.albaran.productos
          : [];

        console.log('Albarán seleccionado:', this.albaran);
        console.log('Productos del albarán:', this.productos);
      }
    } catch (error: any) {
      console.error('Error de Firebase:', error);

      this.error = error.message || 'No se pudieron cargar los albaranes.';
    } finally {
      this.cargando = false;

      // Actualizar la vista de Angular
      this.cdr.detectChanges();

      console.log('Carga de albaranes finalizada');
    }
  }

  // Calculamos el importe total
  get total() {
    return this.productos.reduce(
      (suma, producto) =>
        suma + (Number(producto.cantidad) * Number(producto.precio)),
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