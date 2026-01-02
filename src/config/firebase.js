// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyD3Pqqlfn2m3CgfZBIj8exWlSIpg6RPxYk",
  authDomain: "luxdrive-bd2ad.firebaseapp.com",
  projectId: "luxdrive-bd2ad",
  storageBucket: "luxdrive-bd2ad.firebasestorage.app",
  messagingSenderId: "153655641464",
  appId: "1:153655641464:web:4135c08ee38465dfc2348d"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
