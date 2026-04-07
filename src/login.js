/*
    login.js
    1-31-26

    Java Script file for login.html
    Isaac C.
*/

import { login_email, redirect_if_loggedin } from "./firebase/firebase_auth";

const showpass_btn = document.querySelector(".toggle");
const form = document.querySelector("form")

const email = document.getElementById("email");
const password = document.getElementById("password");

/* Redirect user if they're already logged in */
redirect_if_loggedin("/pages/dashboard.html");

initialize_page();
// else alert("Error finding elements");


/* Initializes events of the buttons */
function initialize_page() {

   showpass_btn.addEventListener("click", togglePassword);

   form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const in_email = email.value;
      const in_password = password.value;
      const status = document.getElementById("status")

      const result = await login_email(in_email, in_password);

      /* Login... */
      if (!(result.success)) {
         status.textContent = result.error;
      }

      redirect_if_loggedin("/pages/dashboard.html");
   });
}

/* For showing and hiding password */
function togglePassword() {
   const input = document.getElementById("password");
   const isHidden = input.type === "password";

   input.type = isHidden ? "text" : "password";
   showpass_btn.textContent = isHidden ? "Hide" : "Show";
   showpass_btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
}

