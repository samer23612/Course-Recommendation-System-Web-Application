/* 
    firebase_auth.js
    2-6-26

    Java Script file for handling authenication it provides export functions to call 
    from pages. 
    Isaac C.
*/

import { signInWithEmailAndPassword, onAuthStateChanged, signOut, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { fb_auth } from "../firebase/firebase_init";
import { create_user_entry } from "./firebase_store";


/* Register a user with a give email and password */
export async function register_email(email, password, display_name) {
   let user_credentials;

   /* Create account */
   try {
      user_credentials = await createUserWithEmailAndPassword(
         fb_auth,
         email,
         password
      );

      await updateProfile(user_credentials.user, {
         displayName: display_name
      });

   } catch (error) {
      return {
         success: false,
         error: error,
         userCreds: null
      };
   }

   /* Add user to Database */
   try {
      await create_user_entry(user_credentials);

   } catch (error) {
      await user_credentials.user.delete(); /* Rollback */

      return {
         success: false,
         error: error,
         userCreds: null
      };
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
      const user_credentials = await signInWithEmailAndPassword(fb_auth, email, password);
      userloggedin = user_credentials;
      return { success: true };
   } catch (error) { return { success: false, error: error }; }
}

export async function auth_logout() {
   try {
      await signOut(fb_auth);
      return { success: true };
   } catch (error) { return { success: false, error: error }; }
}

/* Redirect user to a page if they're already logged in */
export function redirect_if_loggedin(location) {
   onAuthStateChanged(fb_auth, (user) => {
      /* If user is logged in, send to given page */
      if (user) {
         window.location.href = location;
      }
   });
}

/* Redirects a user to the login page if user is not logged in */
export function require_login(page_logic) {
   onAuthStateChanged(fb_auth, (user) => {
      if (!user) {
         window.location.href = '/pages/login.html';
      } else { /* Run spacified page login */
         page_logic(user);
      }
   });
}
