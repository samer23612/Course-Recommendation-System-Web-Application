import { require_login, auth_logout } from "./firebase/firebase_auth";
import { initialize_catalog } from "./courselist";

document.body.classList.add("dark");

require_login((user) => {
   initialize_page(user);
});



let authed_user = null;

const tabs = document.querySelectorAll(".nav-tab");

function initialize_page(user) {
   initialize_dashboard(user);
   initialize_catalog();

   // Makes tabs changeable
   setup_tabs();
};


function initialize_dashboard(user) {
   const user_welcome_header = document.getElementById("username");
   const logout_btn = document.getElementById("logout-btn");
   const theme_toggle = document.getElementById("theme-toggle");
   const active_course = document.getElementById("active-course");

   authed_user = user;
   user_welcome_header.textContent = authed_user.displayName;

   // Logout button 
   logout_btn.addEventListener("click", (e) => {
      auth_logout();
   });

   // Theme toggle button 
   theme_toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      theme_toggle.innerHTML = document.body.classList.contains("dark") ? "☀️" : "🌙";
   });


   function setup_tabs() {
      tabs.forEach(tab => {
         tab.addEventListener("click", () => {
            // switch active tab
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // switch content
            document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
            document.querySelector(`#${tab.dataset.tab}`).classList.add("active");
         });
      });
   }
}
