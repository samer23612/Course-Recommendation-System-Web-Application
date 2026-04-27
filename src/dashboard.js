/* 
    dashboard.js
    4-9-26

    Java Script file for handling dashboard page. Sets up tabs and adds logic to dark and light theme.
    Isaac C.
*/

import { require_login, auth_logout } from "./firebase/firebase_auth";
import { all_courses, all_courses_list, initialize_catalog, render_courses } from "./courselist";
import { FB_AUTH } from "./firebase/firebase_init";
import { FS_get_user } from "./firebase/firebase_store";
import { getRecommendedCourseRefs } from "./recommendationlogic";

export let DASH_USER_DATA;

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

   DASH_USER_DATA = await FS_get_user(FB_AUTH.currentUser.uid); /* Global authed-user data */
   const recommend_courses = getRecommendedCourseRefs(all_courses_list, DASH_USER_DATA);


   /* Set user cards */
   completed_courses_stat.textContent = DASH_USER_DATA.courses.completed.length;
   enrolled_courses_stat.textContent = DASH_USER_DATA.courses.enrolled.length;
   courses_inlist.textContent = DASH_USER_DATA.courses.todo.length;
   credithours_stat.textContent = DASH_USER_DATA.courses.completed.reduce(
      (sum, course) => sum + (all_courses.get(course).credits || 0),
      0
   );

   /* Enrolled course list */
   if (DASH_USER_DATA.courses.enrolled.length > 0) {
      const enrolled_section = document.getElementById("enrolled-section");
      enrolled_section.innerHTML = `<div class="courses" id="enrolled-courses"> </div>`;

      render_courses(DASH_USER_DATA.courses.enrolled, "enrolled-courses");
   } else {
      const enrolled_section = document.getElementById("enrolled-section");

      enrolled_section.innerHTML = `
            <div class="start-today" id="enrolled-text">
               <h2>Start Your Learning Journey</h2>
               <p>You haven't enrolled in any courses yet. Browse our catalog and find the perfect course for you.</p>
               <button class="recommend-btn">Find Courses</button>
            </div>`;
   }

   if (DASH_USER_DATA.courses.todo.length > 0) {
      const todo_section = document.getElementById("todo-section");
      todo_section.innerHTML = `<div class="courses" id="todo-courses"> </div>`;

      render_courses(DASH_USER_DATA.courses.todo, "todo-courses");
   } else {
      const todo_section = document.getElementById("todo-section");

      todo_section.innerHTML = `
            <div class="start-today" id="todo-text">
               <h2>Start Your Learning Journey</h2>
               <p>You haven't enrolled in any courses yet. Browse our catalog and find the perfect course for you.</p>
            </div>`;
   }

   if (DASH_USER_DATA.courses.completed.length > 0) {
      const completed_section = document.getElementById("completed-section");
      completed_section.innerHTML = `<div class="courses" id="completed-course-list"> </div>`;

      render_courses(DASH_USER_DATA.courses.completed, "completed-course-list");
   } else {
      const completed_section = document.getElementById("completed-section");
      completed_section.innerHTML = `<h3>Havent completed any courses yet? Lets change that!</h3>`;
   }

   if (recommend_courses.length > 0) {
      const recommended_section = document.getElementById("recommended-courses");
      recommended_section.innerHTML = '<div class="courses" id="recommended-course-list"> </div>';

      render_courses(recommend_courses, "recommended-course-list");
   }
}

/* Initializes buttons and header */
async function initialize_dashboard() {
   const user_welcome_header = document.getElementById("username");
   const logout_btn = document.getElementById("logout-btn");
   const theme_toggle = document.getElementById("theme-toggle");

   DASH_USER_DATA = await FS_get_user(FB_AUTH.currentUser.uid); /* Global authed-user data */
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