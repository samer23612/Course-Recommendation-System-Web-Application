/* 
    dashboard.js
    4-9-26

    Java Script file for handling dashboard page. Sets up tabs and adds logic to dark and light theme.
    Isaac C.
*/

import { require_login, auth_logout } from "./firebase/firebase_auth";
import { initialize_catalog } from "./courselist";
import { FB_AUTH } from "./firebase/firebase_init";
import { FS_get_users_courses } from "./firebase/firebase_store";

document.body.classList.add("dark");

require_login((user) => {
   initialize_page();
});


function initialize_page() {
   initialize_dashboard();
   initialize_catalog();
   setup_tabs();
};


export async function update_dashboard() {
   const completed_courses_stat = document.getElementById("course-completed-num");
   const enrolled_courses_stat = document.getElementById("course-enrolled-num");
   const credithours_stat = document.getElementById("hours-earned-num");
   const courses_inlist = document.getElementById("courses-inlist");

   const user_course_data = await FS_get_users_courses(FB_AUTH.currentUser.uid);

   completed_courses_stat.textContent = user_course_data.completed.length;
   enrolled_courses_stat.textContent = user_course_data.enrolled.length;
   credithours_stat.textContent = user_course_data.enrolled.length * 2;
   courses_inlist.textContent = user_course_data.todo.length;
}


async function initialize_dashboard() {
   const user_welcome_header = document.getElementById("username");
   const logout_btn = document.getElementById("logout-btn");
   const theme_toggle = document.getElementById("theme-toggle");

   user_welcome_header.textContent = FB_AUTH.currentUser.displayName;

   // Logout button 
   logout_btn.addEventListener("click", (e) => {
      auth_logout();
   });

   // Theme toggle button 
   theme_toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      theme_toggle.innerHTML = document.body.classList.contains("dark") ? "☀️" : "🌙";
   });

   /* Sets the data to the cards */
   update_dashboard();
}


function setup_tabs() {
   const tabs = document.querySelectorAll(".nav-tab");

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