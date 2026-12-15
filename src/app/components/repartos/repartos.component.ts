import { Component } from '@angular/core';
import { GoogleMapsModule } from '@angular/google-maps';

@Component({
  selector: 'app-repartos',
  standalone: true,
  imports: [GoogleMapsModule],
  templateUrl: './repartos.component.html',
  styleUrls: ['./repartos.component.scss']
})
export class RepartosComponent {

  centro = {
    lat: 37.3891,
    lng: -5.9845
  };

  opcionesMapa: google.maps.MapOptions = {
    center: this.centro,
    zoom: 11,
    mapTypeId: 'roadmap',
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: true
  };

  repartos = [
    {
      numero: 'RO-1047',
      cliente: 'Construcciones Alba',
      direccion: 'Triana, Sevilla',
      lat: 37.384,
      lng: -6.003,
      peso: '1250 kg',
      estado: 'Pendiente',
      seleccionado: true
    },
    {
      numero: 'RO-1048',
      cliente: 'Metalúrgica Martín',
      direccion: 'Nervión, Sevilla',
      lat: 37.382,
      lng: -5.967,
      peso: '850 kg',
      estado: 'Pendiente',
      seleccionado: true
    },
    {
      numero: 'RO-1049',
      cliente: 'Obras del Sur',
      direccion: 'Los Remedios, Sevilla',
      lat: 37.375,
      lng: -6.004,
      peso: '500 kg',
      estado: 'Entregado',
      seleccionado: true
    },
    {
      numero: 'RO-1050',
      cliente: 'Reformas Vega',
      direccion: 'Macarena, Sevilla',
      lat: 37.410,
      lng: -5.987,
      peso: '700 kg',
      estado: 'Pendiente',
      seleccionado: false
    },
    {
      numero: 'RO-1051',
      cliente: 'Construcciones Sur',
      direccion: 'Sevilla Este',
      lat: 37.405,
      lng: -5.923,
      peso: '950 kg',
      estado: 'Pendiente',
      seleccionado: false
    }
  ];

  get totalEntregas() {
    return this.repartos.length;
  }

  get entregasCompletadas() {
    return this.repartos.filter(r => r.estado === 'Entregado').length;
  }

  get progreso() {
    return Math.round(
      (this.entregasCompletadas / this.totalEntregas) * 100
    );
  }

  get repartosSeleccionados() {
    return this.repartos.filter(r => r.seleccionado);
  }

  cambiarSeleccion(reparto: any) {
    reparto.seleccionado = !reparto.seleccionado;
  }

  marcarEntregado(reparto: any) {
    reparto.estado = 'Entregado';
  }

  centrarMapa(reparto: any) {
    this.centro = {
      lat: reparto.lat,
      lng: reparto.lng
    };

    this.opcionesMapa = {
      ...this.opcionesMapa,
      center: this.centro,
      zoom: 14
    };
  }

}