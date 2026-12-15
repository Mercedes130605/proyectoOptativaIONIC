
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

  ngOnInit() {
    this.cargarProductos();
  }

  async cargarProductos() {
    const referencia = collection(db, 'productos');
    const resultado = await getDocs(referencia);

    this.productos = resultado.docs.map(documento => ({
      id: documento.id,
      ...documento.data()
    }));
  }
}