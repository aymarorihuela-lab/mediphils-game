import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database"; // Cambiamos analytics por database

const firebaseConfig = {
  apiKey: "AIzaSyClBN4dAkRl07nWLBN4K2-KkD1qurV6YXw",
  authDomain: "mediphils-game.firebaseapp.com",
  projectId: "mediphils-game",
  storageBucket: "mediphils-game.firebasestorage.app",
  messagingSenderId: "807615422831",
  appId: "1:807615422831:web:4f26f0e098f0c3d59c089a",
  measurementId: "G-P37NYGKY0H",
  databaseURL: "https://mediphils-game-default-rtdb.firebaseio.com/" 
};
// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos la base de datos (db) para que la mesa la pueda usar
export const db = getDatabase(app);