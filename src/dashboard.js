import { require_login, auth_logout } from "./firebase/firebase_auth";

require_login((user) => {
   initialize_page(user);
});

let authed_user = null;

const logout_btn = document.getElementById("logout-btn");
const recom_btn = document.getElementById("recommend");
const status = document.getElementById("status");

function initialize_page(user) {
   authed_user = user;
   logout_btn.addEventListener("click", (e) => {
      auth_logout();
   });

   recom_btn.addEventListener("click", (e) => {
      window.location.href = "./recommendation";
   });

   status.textContent = `logged in as ${authed_user.displayName}`;
}