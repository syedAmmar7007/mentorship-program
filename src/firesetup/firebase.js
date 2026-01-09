// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";


// const firebaseConfig = {
//   apiKey: "AIzaSyDYRRvxdrJD2byOhamBtEy5lmmsq08ij3M",
//   authDomain: "mvp-project-aff97.firebaseapp.com",
//   projectId: "mvp-project-aff97",
//   storageBucket: "mvp-project-aff97.appspot.com",
//   messagingSenderId: "1044139969798",
//   appId: "1:1044139969798:web:e15e884841b8c7ea462287",
//   measurementId: "G-0KERF4LEW2",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Firebase Auth
// export const auth = getAuth(app);

// // Firestore
// export const db = getFirestore(app);


// export default app;
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAIGING_SENDER_ID,
  appId:import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);


