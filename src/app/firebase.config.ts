import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDo4EEBkuzh6EHY-OUDEIs3MMloKS_xoXY",
  authDomain: "romeroproyectoionic.firebaseapp.com",
  projectId: "romeroproyectoionic",
  storageBucket: "romeroproyectoionic.firebasestorage.app",
  messagingSenderId: "710121301248",
  appId: "1:710121301248:web:a2f27af5650b1354873fe5",
  measurementId: "G-LDT4L01W7Z"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Conectar con Firestore
export const db = getFirestore(app);