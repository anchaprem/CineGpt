// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBvOmW_UP21rk82uw74QAP5X8YOpy5A73E",
  authDomain: "cinegpt-d9e6b.firebaseapp.com",
  projectId: "cinegpt-d9e6b",
  storageBucket: "cinegpt-d9e6b.firebasestorage.app",
  messagingSenderId: "130770074815",
  appId: "1:130770074815:web:48feb7ea4c0525be429a0a",
  measurementId: "G-JTQ3XBJPYK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();