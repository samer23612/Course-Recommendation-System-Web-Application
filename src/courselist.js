/* 
    courselsit.js
    2-4-26

    Java Script file handeling course list tab on the dashboard!
    Isaac C.
*/

import { update_dashboard } from "./dashboard";
import { FB_AUTH } from "./firebase/firebase_init";
import { ADD_ACTION, FS_add_user_course_entry, FS_get_all_courses, FS_get_subjects } from "./firebase/firebase_store";

let all_courses = [];
let filters;

function showcourse_popup(course) {
   const popup = document.getElementById("popup");
   const popup_couse_name = document.getElementById("popup-course-name");
   const popup_course_desc = document.getElementById("popup-course-desc");
   const popup_course_subject = document.getElementById("popup-course-subject");
   const popup_course_hours = document.getElementById("popup-course-hours");

   popup_couse_name.textContent = `${course.course_title}`;
   popup_course_desc.textContent = `${course.description}`;
   popup_course_subject.innerHTML = `<i class="fa-solid fa-book-open"></i> ${course.subject} ${course.course_number}`;
   popup_course_hours.innerHTML = `<i class="fa-solid fa-clock"></i> ${course.credits} Credit Hours`;
   popup.classList.add("active");


   /* Enroll course and Add to list */
   const popup_course_enroll = document.getElementById("popup-course-enroll");
   const popup_course_todoadd = document.getElementById("popup-course-todoadd");

   const course_ref = `${course.subject}-${course.course_number}`;

   popup_course_enroll.addEventListener("click", () => {
      try { FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, ADD_ACTION.ENROLL); }
      catch (error) { console.error(error); return; }
      console.log("Updating dashboard...");
      update_dashboard();
   });

   popup_course_todoadd.addEventListener("click", () => {
      try { FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, ADD_ACTION.TODO); }
      catch (error) { console.error(error); return; }
      console.log("Updating dashboard...");
      update_dashboard();
   });
}


export async function initialize_catalog() {
   const search_course = document.getElementById("search-box-course");
   const subject_filter = document.getElementById("subject-filter");
   const credithour_filter = document.getElementById("credithour-filter");
   const level_filter = document.getElementById("level-filter");
   const back_course = document.getElementById("back-course");

   const applyfilter_btn = document.getElementById("apply-filter");

   all_courses = await FS_get_all_courses();

   back_course.addEventListener("click", (e) => {
      e.preventDefault();
      const popup = document.getElementById("popup");
      popup.classList.remove("active");
   });

   const subjects = await FS_get_subjects();

   subjects.forEach(subject => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      subject_filter.appendChild(option);
   });

   applyfilter_btn.addEventListener("click", () => {

      filters = {
         subject: subject_filter.value,
         credits: credithour_filter.value,
         level: level_filter.value,
         query: search_course.value
      };

      const filtered_courses = filter_courses(all_courses, filters);
      render_courses(filtered_courses, "course-catalog");
   });

   render_courses(all_courses, "course-catalog");
}


export function render_courses(courses, container_id) {
   const container = document.getElementById(container_id);

   // Clear existing content
   container.innerHTML = "";

   if (!courses || courses.length === 0) {
      container.innerHTML = "<p class='empty'>No courses found.</p>";
      return;
   }

   const fragment = document.createDocumentFragment();

   courses.forEach(course => {
      const card = document.createElement("div");
      card.className = "card";

      const title = course.course_title || "Untitled Course";
      const subject = course.subject || "";
      const number = course.course_number || "";
      const credits = course.credits ?? "N/A";

      card.innerHTML = `
         <img src="/src/assets/images/campuslife.jpg" alt="${course.course_title}" />
      <h2>${course.course_title}</h2>
      <ul class="course-stats">
                  <li><i class="fa-solid fa-book-open"></i> ${course.subject} ${course.course_number}</li>
                  <li><i class="fa-solid fa-clock"></i> ${course.credits}</li>
      </ul>
      <a class="view-course-btn">View Course <i class="fa-solid fa-angle-right"></i></a>`;


      card.addEventListener("click", () => {
         showcourse_popup(course);
      });

      fragment.appendChild(card);
   });

   container.appendChild(fragment);
}



function filter_courses(courses, filters) {
   let filtered = courses;

   if (filters.subject && filters.subject !== "all") {
      filtered = filtered.filter(c => c.subject === filters.subject);
   }

   if (filters.credits && filters.credits !== "all") {
      filtered = filtered.filter(c => String(c.credits) === String(filters.credits));
   }

   if (filters.level && filters.level !== "all") {
      filtered = filtered.filter(c => String(c.level) === String(filters.level));
   }

   if (filters.query && filters.query.trim() !== "") {
      const q = filters.query.toLowerCase();

      filtered = filtered.filter(c =>
         c.course_title.toLowerCase().includes(q) ||
         c.description.toLowerCase().includes(q) ||
         c.subject.toLowerCase().includes(q) ||
         String(c.course_number).includes(q)
      );
   }

   return filtered;
}



