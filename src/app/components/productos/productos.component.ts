import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase.config';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.scss']
})

export class ProductosComponent implements OnInit {
  productos: any[] = [];
  cargando = true;
  error = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarProductos();
  }

  async cargarProductos() {
    this.cargando = true;
    this.error = '';

    try {
      console.log('Conectando con Firebase...');

      const referencia = collection(db, 'productos');

      console.log('Consultando colección productos...');

      const resultado = await getDocs(referencia);

      this.productos = resultado.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
      }));

      console.log('Productos recibidos:', this.productos);
    } catch (error: any) {
      console.error('Error de Firebase:', error);

      this.error = error.message || 'No se pudieron cargar los productos.';
    } finally {
      this.cargando = false;

      // Actualizar la vista de Angular
      this.cdr.detectChanges();

      console.log('Carga finalizada');
    }
  }
}