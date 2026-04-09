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
const FB_APP = initializeApp(fb_config);
export const FB_AUTH = getAuth(FB_APP);
export const FB_FIRESTORE = getFirestore(FB_APP);

/* Used for testing remove for proudction */
connectAuthEmulator(FB_AUTH, "http://localhost:9099");
connectFirestoreEmulator(FB_FIRESTORE, "localhost", 8080);


