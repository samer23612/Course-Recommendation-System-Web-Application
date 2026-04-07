import { redirect_if_loggedin, register_email } from "./firebase/firebase_auth";
import { fb_firestore } from "./firebase/firebase_init";
import { add_user } from "./firebase/firebase_store";

/* User already loggedin? redirect to dashboard!! */
redirect_if_loggedin("/pages/dashboard.html");

const form = document.querySelector("form");
const showpass_btn = document.querySelector(".toggle");

console.log(fb_firestore._settings.host);

showpass_btn.addEventListener("click", togglePassword);

form.addEventListener("submit", async (e) => {
   e.preventDefault();

   const fullname = document.getElementById("name");
   const email = document.getElementById("email");
   const password = document.getElementById("password");
   const confirm_pass = document.getElementById("confirm");

   if (fullname.value.length > 30) {
      alert("Full name too long!");
      fullname.value = "";
      return;
   }

   if (password.value !== confirm_pass.value) {
      alert("Password don't match!");
      confirm_pass.vlaue = "";
      return;
   }

   const result = await register_email(email.value, password.value, fullname.value);

   if (!result.success) {
      const status = document.getElementById("status");
      status.textContent = result.error;
   }
});

function togglePassword() {
   const input = document.getElementById("password");
   const isHidden = input.type === "password";

   input.type = isHidden ? "text" : "password";
   showpass_btn.textContent = isHidden ? "Hide" : "Show";
   showpass_btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
}