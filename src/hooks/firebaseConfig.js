// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Substitua pelas suas informações do google-services.json
const firebaseConfig = {
  apiKey: "AIzaSyCbwP948TqSzr6bLjfkJruCVLosRcqgqVg",
  authDomain: "cupomguia.firebaseapp.com",
  projectId: "cupomguia",
  storageBucket: "cupomguia.firebasestorage.app",
  messagingSenderId: "822158836073",
  appId: "1:822158836073:android:e7d432c7d23ad4d725bdf8",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa serviços
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
