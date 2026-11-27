// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1zNalTvv-ZbYxK5pO4WN1KzFZE_Mx2mU",
  authDomain: "skyinten-b8324.firebaseapp.com",
  projectId: "skyinten-b8324",
  storageBucket: "skyinten-b8324.firebasestorage.app",
  messagingSenderId: "528220942813",
  appId: "1:528220942813:web:1a4c1c49744a56c6390634",
  measurementId: "G-0SZVQV1B7D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

window.skyintenFirebase = { app, analytics };
