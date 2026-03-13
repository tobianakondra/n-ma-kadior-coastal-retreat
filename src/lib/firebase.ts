// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCzu-0QeYTXoQrFDmPvPpo1tmp5uCDvKWs",
  authDomain: "nemakadiorhotel.firebaseapp.com",
  projectId: "nemakadiorhotel",
  storageBucket: "nemakadiorhotel.firebasestorage.app",
  messagingSenderId: "257299857409",
  appId: "1:257299857409:web:0eaf8a2796c70d19f2c000",
  measurementId: "G-1H27W0005G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };
