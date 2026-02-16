import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
 
const firebaseConfig = {
  apiKey: "AIzaSyBnx2szzqbQKy14jiUoRdqd6pdq4hvkotY",
  authDomain: "restauranteapp3-5368b.firebaseapp.com",
  projectId: "restauranteapp3-5368b",
  storageBucket: "restauranteapp3-5368b.firebasestorage.app",
  messagingSenderId: "694393184972",
  appId: "1:694393184972:web:1397c739643a97913f1869"
};
 
// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);