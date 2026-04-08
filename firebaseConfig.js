// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEzWWwz6JsDDz3sVuLggZOE1zq7hQ69Nw",
  authDomain: "teste-de-cadastros-8a6ab.firebaseapp.com",
  projectId: "teste-de-cadastros-8a6ab",
  storageBucket: "teste-de-cadastros-8a6ab.firebasestorage.app",
  messagingSenderId: "127375253726",
  appId: "1:127375253726:web:fe633b1e83441ece17a24f",
  measurementId: "G-T17NB6LXPV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export{ database };