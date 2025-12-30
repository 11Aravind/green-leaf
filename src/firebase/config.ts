import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';

// Firebase configuration
// TODO: Replace with your actual Firebase project credentials
const firebaseConfig = {
  apiKey: "AIzaSyCT7C2LK82HfB1_N_AG-iq_KFCORwdsAgQ",
  authDomain: "green-leafe.firebaseapp.com",
  projectId: "green-leafe",
  storageBucket: "green-leafe.firebasestorage.app",
  messagingSenderId: "404873776806",
  appId: "1:404873776806:web:eb8b80530d8098f301ae67",
  measurementId: "G-HNJ0YS30QY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Enable offline persistence
enableIndexedDbPersistence(db)
  .then(() => {
    console.log('✅ Offline persistence enabled');
  })
  .catch((err) => {
    if (err.code === 'failed-precondition') {
      // Multiple tabs open, persistence can only be enabled in one tab at a time
      console.warn('⚠️ Offline persistence failed: Multiple tabs open');
    } else if (err.code === 'unimplemented') {
      // The current browser doesn't support persistence
      console.warn('⚠️ Offline persistence not supported in this browser');
    }
  });

export default app;

