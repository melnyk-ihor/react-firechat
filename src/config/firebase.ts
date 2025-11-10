// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDlqMDr5mU9BRkr_bJvFm0jBtE4sc0yBM",
  authDomain: "react-firechat-98655.firebaseapp.com",
  projectId: "react-firechat-98655",
  storageBucket: "react-firechat-98655.firebasestorage.app",
  messagingSenderId: "934202826987",
  appId: "1:934202826987:web:6a273443703f1fe4a95eae"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

export default app;
