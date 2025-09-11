// src/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

/* Configuración de Firebase */
const firebaseConfig = {
  apiKey: "AIzaSyDQPDVzjoWTC-FF7mzbqeKY1Q1iDeTFphE",
  authDomain: "myfirstapp-96b16.firebaseapp.com",
  projectId: "myfirstapp-96b16",
  storageBucket: "myfirstapp-96b16.firebasestorage.app",
  messagingSenderId: "945232402745",
  appId: "1:945232402745:web:35698e9925b179065970e8",
  measurementId: "G-SXNJRB96EX"
};

/* Inicializar Firebase */
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

/* Inicializar Firestore y Auth */
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
