// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXfK75IUXItEyg8Sv74PwfvJSWmuyZ7vo",
  authDomain: "balancy-5d686.firebaseapp.com",
  projectId: "balancy-5d686",
  storageBucket: "balancy-5d686.firebasestorage.app",
  messagingSenderId: "92906096022",
  appId: "1:92906096022:web:b11af8f07d819c305449b7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)
