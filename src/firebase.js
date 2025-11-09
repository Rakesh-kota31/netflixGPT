// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCzvuehWvQuDxm-y-KR53chimNZ01Xyhbs",
  authDomain: "netflixgpt-1a06a.firebaseapp.com",
  projectId: "netflixgpt-1a06a",
  storageBucket: "netflixgpt-1a06a.firebasestorage.app",
  messagingSenderId: "67673171426",
  appId: "1:67673171426:web:788323d1e7bedde5b945bb",
  measurementId: "G-XL6QMNT0G7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
