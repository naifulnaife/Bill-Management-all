// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDBJ6vcixzaHKzUoKAyFSda0DWGnAPLZCY",
  authDomain: "bill-pay-system.firebaseapp.com",
  projectId: "bill-pay-system",
  storageBucket: "bill-pay-system.firebasestorage.app",
  messagingSenderId: "516122513931",
  appId: "1:516122513931:web:1543c4cc6d4fc119efed0e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;