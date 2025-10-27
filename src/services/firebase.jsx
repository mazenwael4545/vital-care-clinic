import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDJ-CfUEuxsztPIpTQQ2xHttQhcrpQup6s",
  authDomain: "clinic-booking-app-be337.firebaseapp.com",
  projectId: "clinic-booking-app-be337",
  storageBucket: "clinic-booking-app-be337.firebasestorage.app",
  messagingSenderId: "428488757323",
  appId: "1:428488757323:web:338ec4037279d180107dce",
  measurementId: "G-JX849D8H3S",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();
