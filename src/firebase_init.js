/*
    firebase_init.js
    2-3-26

    Initializes firebase link.
    Isaac C.
*/

import { initializeApp } from "firebase/app";

/* This is safe to expose to client but NEED to write security rules */
/* TODO: Setup security rules for Firestore */
const fb_config = {
    apiKey: "AIzaSyBpZyR1mmH7PfFc3g21TwwgBv1w9D9qLEo",
    authDomain: "course-recommendation-sy-29fe3.firebaseapp.com",
    projectId: "course-recommendation-sy-29fe3",
    storageBucket: "course-recommendation-sy-29fe3.firebasestorage.app",
    messagingSenderId: "430635310242",
    appId: "1:430635310242:web:c28345db2c7273a821cbfb",
    measurementId: "G-EM6NXDKRML"
}

/* Initialize application and link to Firebase Console */
const fb_app = initializeApp(fb_config);

/* Returns the Firebase app instance */
export function get_fb_app() {
    return fb_app;
}
