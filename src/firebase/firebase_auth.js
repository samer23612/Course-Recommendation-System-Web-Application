/* 
    firebase_auth.js
    2-6-26

    Java Script file for handling authenication it provides export functions to call 
    from pages. 
    Isaac C.
*/

import { signInWithEmailAndPassword, onAuthStateChanged, signOut, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { fb_auth } from "../firebase/firebase_init";

/* Register a user with a give email and password */
export async function register_email(email, password, display_name) {
   let result = {};
   let user_credentials;

   try {
      user_credentials = await createUserWithEmailAndPassword(fb_auth, email, password);
   } catch (error) {
      result = { success: false, error: error };
      return result;
   }

   /* Add user to DB */
   try {
      await updateProfile(user_credentials.user, {
         displayName: display_name
      });
   } catch (error) {
      await user_credentials.user.delete();
      result = { success: false, error: error };
      return result;
   }

   result = { success: true, userCreds: user_credentials };
   return result;
}

/* Used for signing in with email and password */
export async function login_email(email, password) {

   try {
      const user_credentials = await signInWithEmailAndPassword(fb_auth, email, password);
      return { success: true };
   } catch (error) { return { success: false, error: error }; }

}

export async function auth_logout() {
   try {
      await signOut(fb_auth);
      return { success: true };
   } catch (error) {
      return { success: false, error: error };
   }
}

/* Redirect user to a page if they're already logged in */
export function redirect_if_loggedin(location) {
   onAuthStateChanged(fb_auth, (user) => {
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
      } else {
         page_logic(user);
      }
   });
}
