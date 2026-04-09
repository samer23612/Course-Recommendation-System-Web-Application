/* 
    firebase_auth.js
    2-6-26

    Java Script file for handling authenication it provides export functions to call 
    from pages. 
    Isaac C.
*/

import { signInWithEmailAndPassword, onAuthStateChanged, signOut, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { FB_AUTH } from "../firebase/firebase_init";
import { create_user_entry } from "./firebase_store";

/* Register a user with a give email and password */
export async function register_email(email, password, display_name) {
   let user_credentials;

   /* Create account */
   try {
      user_credentials = await createUserWithEmailAndPassword(
         FB_AUTH,
         email,
         password
      );

      await updateProfile(user_credentials.user, {
         displayName: display_name
      });

   } catch (error) {
      throw error;
   }

   /* Add user to Database */
   try {
      await create_user_entry(user_credentials);

   } catch (error) {
      await user_credentials.user.delete(); /* Rollback */
      throw error;
   }

   return {
      success: true,
      error: null,
      userCreds: user_credentials
   };

}

/* Used for signing in with email and password */
export async function login_email(email, password) {
   try {
      const user_credentials = await signInWithEmailAndPassword(FB_AUTH, email, password);
      userloggedin = user_credentials;
      return { success: true };
   } catch (error) { return { success: false, error: error }; }
}


export async function auth_logout() {
   try {
      await signOut(FB_AUTH);
      return { success: true };
   } catch (error) { return { success: false, error: error }; }
}


/* Redirect user to a page if they're already logged in */
export function redirect_if_loggedin(location) {
   onAuthStateChanged(FB_AUTH, (user) => {
      /* If user is logged in, send to given page */
      if (user) {
         window.location.href = location;
      }
   });
}


/* Redirects a user to the login page if user is not logged in */
export function require_login(page_logic) {
   onAuthStateChanged(FB_AUTH, (user) => {
      if (!user) {
         window.location.href = '/pages/login.html';
      } else { /* Run spacified page login */
         page_logic();
      }
   });
}
