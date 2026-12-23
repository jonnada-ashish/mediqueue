import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAbjwjP1qT2ygf3BiBrxh0yX8viIMIyrRk",
  authDomain: "mediqueue-e6602.firebaseapp.com",
  projectId: "mediqueue-e6602",
  storageBucket: "mediqueue-e6602.firebasestorage.app",
  messagingSenderId: "930283925020",
  appId: "1:930283925020:web:91c23f8257b1ba695679d9",
  measurementId: "G-4D2VER3W31",
};

export const app = initializeApp(firebaseConfig);

export const analyticsPromise =
  typeof window !== "undefined"
    ? isSupported().then((supported) => (supported ? getAnalytics(app) : null))
    : Promise.resolve(null);
