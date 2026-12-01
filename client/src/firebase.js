// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "websitebuilder-276f8.firebaseapp.com",
  projectId: "websitebuilder-276f8",
  storageBucket: "websitebuilder-276f8.firebasestorage.app",
  messagingSenderId: "55503962118",
  appId: "1:55503962118:web:0c7c8bb3945dd66a7f0387",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
