
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBiyGCuAwF0x5yYg9nOw-vCUIydUeAbcG4",
  authDomain: "chatapp-69ba1.firebaseapp.com",
  projectId: "chatapp-69ba1",
  storageBucket: "chatapp-69ba1.firebasestorage.app",
  messagingSenderId: "545289215284",
  appId: "1:545289215284:web:e47e4edc84dba498aa5961",
  measurementId: "G-L3YP4ELBQS"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
