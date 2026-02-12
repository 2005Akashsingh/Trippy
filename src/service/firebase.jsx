// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxqttRcJgij4FTqg-OtewIRcKg2zy9NyM",
  authDomain: "ai-travel-planer-16182.firebaseapp.com",
  projectId: "ai-travel-planer-16182",
  storageBucket: "ai-travel-planer-16182.firebasestorage.app",
  messagingSenderId: "754185446674",
  appId: "1:754185446674:web:7b1163286c78b25b177fcb",
  measurementId: "G-E316Q3W76F"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);