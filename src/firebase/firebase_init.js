/*
    firebase_init.js
    2-3-26

    Initializes firebase link.
    Isaac C.
*/

import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

/* This is safe to expose to client but NEED to write security rules */
/* TODO: Setup security rules for Firestore */
/* THIS IS ISAAC'S API KEY... */
const fb_config = {
   apiKey: "AIzaSyAXimIIszMe1u8YXDt42-j23n3bY0mVJgg",
   authDomain: "first-fb-a0e7b.firebaseapp.com",
   projectId: "first-fb-a0e7b",
   storageBucket: "first-fb-a0e7b.firebasestorage.app",
   messagingSenderId: "145391324678",
   appId: "1:145391324678:web:c3ce65f8ce8eb5a0e53d87",
   measurementId: "G-HNY21DFWZS"
};


/* Initialize application and link to Firebase Console */
const fb_app = initializeApp(fb_config);

export const fb_auth = getAuth(fb_app);
export const fb_firestore = getFirestore(fb_app);

/* Used for testing remove for proudction */
connectAuthEmulator(fb_auth, "http://localhost:9099");
connectFirestoreEmulator(fb_firestore, "localhost", 8080);

console.log("Initialized Firebase!");
console.log(fb_firestore._settings.host);

