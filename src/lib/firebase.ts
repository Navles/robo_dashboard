// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC08w0RGgutCy9WqogAT6JDffKn3GGHXoc",
  authDomain: "ajar-management.firebaseapp.com",
  projectId: "ajar-management",
  storageBucket: "ajar-management.firebasestorage.app",
  messagingSenderId: "913424025576",
  appId: "1:913424025576:web:6ec3750a1cf5cf0c2a065d",
  measurementId: "G-LDQRGVYYE6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export { app, analytics };
