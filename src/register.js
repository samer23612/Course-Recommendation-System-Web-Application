import { redirect_if_loggedin, register_email } from "./firebase/firebase_auth";

/* User already has account redirect to dashboard!! */
redirect_if_loggedin("./dashboard");

const form = document.querySelector("form");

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
   console.log(result.error);
});