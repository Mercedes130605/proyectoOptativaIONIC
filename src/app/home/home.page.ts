import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {

  categorias = [
    {
      nombre: 'PERFILES',
      descripcion: 'Vigas, tubos, perfiles y más.',
      imagen: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900',
      enlace: '/productos'
    },
    {
      nombre: 'CHAPAS',
      descripcion: 'Lisas, galvanizadas y perforadas.',
      imagen: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?w=900',
      enlace: '/productos'
    },
    {
      nombre: 'TUBOS',
      descripcion: 'Estructurales, redondos y cuadrados.',
      imagen: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=900',
      enlace: '/productos'
    }
  ];

}