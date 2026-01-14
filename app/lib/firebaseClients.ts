// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBM8fqWaUQuZK6i2O34I6XRh9XbylA42Ks",
  authDomain: "fleet-management-system-480308.firebaseapp.com",
  projectId: "fleet-management-system-480308",
  storageBucket: "fleet-management-system-480308.firebasestorage.app",
  messagingSenderId: "710551258034",
  appId: "1:710551258034:web:8726d26b3d890283761aab",
  measurementId: "G-HJ9916P5FJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);