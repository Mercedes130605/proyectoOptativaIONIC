import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton
} from '@ionic/angular';

import { db } from '../firebase.config';

import {
  collection,
  addDoc
} from 'firebase/firestore';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton
  ],
  standalone: true
})
export class HomePage {

  async insertar() {

    try {

      await addDoc(collection(db, 'productos'), {
        metros: 15.6,
        nombre: "Panel doble",
        precio: 4.7
      });

      console.log('Datos insertados correctamente');

    } catch (error) {

      console.error('Error al insertar:', error);

    }

  }

}