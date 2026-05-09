// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBK066tnhAAXOgtPKWhRiJ6XyQAT8-V5wk",
  authDomain: "coffee-store-app-9eb6e.firebaseapp.com",
  projectId: "coffee-store-app-9eb6e",
  storageBucket: "coffee-store-app-9eb6e.firebasestorage.app",
  messagingSenderId: "664933755002",
  appId: "1:664933755002:web:7e61e56327edf4eaec73c3"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
 
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);