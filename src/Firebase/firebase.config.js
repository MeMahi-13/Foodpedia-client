// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBaAsI40lz9nqDD0FTLc2kicsCSEhsrE38",
  authDomain: "foodpedia-9599a.firebaseapp.com",
  projectId: "foodpedia-9599a",
  storageBucket: "foodpedia-9599a.firebasestorage.app",
  messagingSenderId: "685237203127",
  appId: "1:685237203127:web:9e08eca0cf6e5601131d32",
  measurementId: "G-WJLLWR025N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

