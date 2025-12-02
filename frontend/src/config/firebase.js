// Firebase Client SDK Configuration (Frontend)
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcj6L5GBEBgpsX5K5wwelsAbMZG8hkgiw",
  authDomain: "unimart-371ef.firebaseapp.com",
  projectId: "unimart-371ef",
  storageBucket: "unimart-371ef.firebasestorage.app",
  messagingSenderId: "279327274282",
  appId: "1:279327274282:web:1f0fec865514cd26249a53",
  measurementId: "G-B17HSNR18W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

export default app;
