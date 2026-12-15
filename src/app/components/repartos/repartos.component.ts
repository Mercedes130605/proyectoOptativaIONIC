import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GoogleMapsModule } from '@angular/google-maps';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase.config';

@Component({
  selector: 'app-repartos',
  standalone: true,
  imports: [GoogleMapsModule],
  templateUrl: './repartos.component.html',
  styleUrls: ['./repartos.component.scss']
})

export class RepartosComponent implements OnInit {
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

  repartos: any[] = [];
  cargando = true;
  error = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarRepartos();
  }

  async cargarRepartos() {
    this.cargando = true;
    this.error = '';

    try {
      console.log('Conectando con Firebase...');

      const referencia = collection(db, 'repartos');

      console.log('Consultando colección repartos...');

      const resultado = await getDocs(referencia);

      this.repartos = resultado.docs.map(documento => ({
        id: documento.id,
        seleccionado: false,
        ...documento.data()
      }));

      console.log('Repartos recibidos:', this.repartos);
    } catch (error: any) {
      console.error('Error de Firebase:', error);

      this.error = error.message || 'No se pudieron cargar los repartos.';
    } finally {
      this.cargando = false;

      this.cdr.detectChanges();

      console.log('Carga de repartos finalizada');
    }
  }

  get totalEntregas() {
    return this.repartos.length;
  }

  get entregasCompletadas() {
    return this.repartos.filter(r => r.estado === 'Entregado').length;
  }

  get progreso() {
    if (this.totalEntregas === 0) {
      return 0;
    }

    return Math.round(
      (this.entregasCompletadas / this.totalEntregas) * 100
    );
  }

  get repartosSeleccionados() {
    return this.repartos.filter(r => r.seleccionado);
  }

  cambiarSeleccion(reparto: any) {
    reparto.seleccionado = !reparto.seleccionado;

    this.cdr.detectChanges();
  }

  async marcarEntregado(reparto: any) {
    try {
      const referencia = doc(db, 'repartos', reparto.id);

      await updateDoc(referencia, {
        estado: 'Entregado'
      });

      reparto.estado = 'Entregado';

      console.log('Reparto actualizado');

      this.cdr.detectChanges();
    } catch (error: any) {
      console.error('Error al actualizar reparto:', error);
    }
  }

  convertirNumero(valor: any): number {
    return Number(valor);
  }

  centrarMapa(reparto: any) {
    this.centro = {
      lat: this.convertirNumero(reparto.lat),
      lng: this.convertirNumero(reparto.lng)
    };

    this.opcionesMapa = {
      ...this.opcionesMapa,
      center: this.centro,
      zoom: 14
    };

    this.cdr.detectChanges();
  }
}