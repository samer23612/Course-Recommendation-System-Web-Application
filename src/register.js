import { redirect_if_loggedin, register_email } from "./firebase/firebase_auth";

/* User already loggedin? redirect to dashboard!! */
// redirect_if_loggedin("/pages/dashboard.html");

const form = document.querySelector("form");
const showpass_btn = document.querySelector(".toggle");

showpass_btn.addEventListener("click", togglePassword);

form.addEventListener("submit", async (e) => {
   e.preventDefault();

   const fullname = document.getElementById("name");
   const email = document.getElementById("email");
   const password = document.getElementById("password");
   const confirm_pass = document.getElementById("confirm");
   const status = document.getElementById("status");

   // validation
   if (fullname.value.length > 30) {
      alert("Full name too long!");
      fullname.value = "";
      return;
   }

   if (password.value !== confirm_pass.value) {
      alert("Passwords don't match!");
      confirm_pass.value = "";
      return;
   }

   try {
      const result = await register_email(
         email.value,
         password.value,
         fullname.value
      );

      if (!result.success) {
         status.textContent = result.error;
         return;
      }

   } catch (error) {
      status.textContent = error.message || String(error);
   }
});


function togglePassword() {
   const input = document.getElementById("password");
   const isHidden = input.type === "password";

   input.type = isHidden ? "text" : "password";
   showpass_btn.textContent = isHidden ? "Hide" : "Show";
   showpass_btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
}