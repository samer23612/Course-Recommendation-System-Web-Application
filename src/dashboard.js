import { require_login, auth_logout } from "./firebase/firebase_auth";
import { get_course_json } from "./courseloaded/courseloader";
import { query } from "firebase/firestore";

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
}

function initialize_catalog() {
   const search_course = document.getElementById("search-box-course");
   const subject_filter = document.getElementById("subject-filter");
   const credithour_filter = document.getElementById("credithour-filter");
   const level_filter = document.getElementById("level-filter");

   const applyfilter_btn = document.getElementById("apply-filter");


   search_course.addEventListener("input", (e) => {
      const filters = {
         subject: subject_filter.value,
         credits: credithour_filter.value,
         level: level_filter.value,
         query: e.target.value.toLowerCase()
      };

      render_courses(filter_courses(filters));
   });


   get_course_json().subjects.forEach(subject => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      subject_filter.appendChild(option);
   });

   applyfilter_btn.addEventListener("click", () => {

      const filters = {
         subject: subject_filter.value,
         credits: credithour_filter.value,
         level: level_filter.value,
         query: search_course.value
      };

      render_courses(filter_courses(filters));
   });

   render_courses(filter_courses({
      subject: subject_filter.value,
      credits: credithour_filter.value,
      level: level_filter.value,
      query: search_course.value
   }));
}



function filter_courses(filters) {


   let filtered = get_course_json().all_courses;

   if (filters.subject && filters.subject !== "all") {
      filtered = filtered.filter(c => c.subject === filters.subject);
   }

   if (filters.credits && filters.credits !== "all") {
      filtered = filtered.filter(c => c.credits === filters.credits);
   }

   if (filters.level && filters.level !== "all") {
      filtered = filtered.filter(c => c.level === filters.level);
   }

   if (filters.query && filters.query.trim() !== "") {
      const q = filters.query.toLowerCase();
      filtered = filtered.filter(c =>
         c.course_title.toLowerCase().includes(q) ||
         c.description.toLowerCase().includes(q)
      );
   }

   return filtered;
}


function render_courses(courses) {
   const container = document.getElementById("course-catalog");

   container.innerHTML = ""; // clear existing cards

   courses.forEach(course => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
      <img src="/src/assets/images/campuslife.jpg" alt="${course.course_title}" />
      <h2>${course.course_title}</h2>
      <p>${course.subject} ${course.course_number}</p>
    `;
      container.appendChild(card);
   });
}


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
