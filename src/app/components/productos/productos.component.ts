import { Component, OnInit } from '@angular/core';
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

  ngOnInit() {
    this.cargarProductos();
  }

  async cargarProductos() {

    try {

      console.log('Conectando con Firebase...');

      const referencia = collection(db, 'productos');

      const resultado = await getDocs(referencia);

      console.log('Número de documentos:', resultado.size);

      this.productos = resultado.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
      }));

      console.log('Productos recibidos:', this.productos);

    } catch (error: any) {

      console.error('Error de Firebase:', error);

      this.error = error.message;

    } finally {

      this.cargando = false;

    }

  }

}