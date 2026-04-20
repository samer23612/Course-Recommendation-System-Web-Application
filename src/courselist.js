/* 
    courselsit.js
    2-4-26

    Java Script file handeling course list tab on the dashboard!
    Isaac C.
*/

import { DASH_USER_DATA, update_dashboard } from "./dashboard";
import { FB_AUTH } from "./firebase/firebase_init";
import { FS_add_user_course_entry, FS_map_all_courses, FS_get_subjects, USER_COURSE_FIELD, FS_remove_user_course_entry } from "./firebase/firebase_store";

let all_courses;      /* Map of all courses COURSE_ID: { course obj } */
let all_courses_list; /* Courses stored in a list for filtering */
let filters;          /* Object of filters for course list */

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
   const popup_imagepreview = document.getElementById("image-preview");
   const course_ref = `${course.subject}-${course.course_number}`;

   popup_imagepreview.src = course.image;

   /* Used onclick to prevent duplicate event listeners */
   popup_course_enroll.onclick = null;
   popup_course_todoadd.onclick = null;

   /* For adding functionality/styling to buttons in course overlay */
   if (!DASH_USER_DATA.courses.enrolled.includes(course_ref)) {
      popup_course_enroll.innerHTML = `Enroll <i class="fa-solid fa-angle-right"></i>`;
      popup_course_enroll.onclick = () => enroll_click(course_ref, popup_course_enroll);

      /* Changing color of button accordingly */
      popup_course_enroll.classList.remove("remove");
      popup_course_enroll.classList.add("add");
   } else {
      popup_course_enroll.innerHTML = `Unenroll <i class="fa-solid fa-angle-right"></i>`;
      popup_course_enroll.onclick = () => unenroll_click(course_ref, popup_course_enroll);

      /* Changing color of button accordingly */
      popup_course_enroll.classList.add("remove");
      popup_course_enroll.classList.remove("add");
   }

   if (!DASH_USER_DATA.courses.todo.includes(course_ref)) {
      popup_course_todoadd.innerHTML = `Add to list <i class="fa-solid fa-angle-right"></i>`;
      popup_course_todoadd.onclick = () => todo_click(course_ref, popup_course_todoadd);

      /* Changing color of button accordingly */
      popup_course_todoadd.classList.remove("remove");
      popup_course_todoadd.classList.add("add");
   } else {
      popup_course_todoadd.innerHTML = `Remove from list <i class="fa-solid fa-angle-right"></i>`;
      popup_course_todoadd.onclick = () => todo_click_remove(course_ref, popup_course_todoadd);

      /* Changing color of button accordingly */
      popup_course_todoadd.classList.add("remove");
      popup_course_todoadd.classList.remove("add");
   }
}

/* Enroll button funtionality */
function enroll_click(course_ref, button_ref) {
   try {
      FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.ENROLL);

      button_ref.innerHTML = `Enrolled <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */
   }
   catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Unenroll button functionality */
function unenroll_click(course_ref, button_ref) {
   try {
      FS_remove_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.ENROLL);
      button_ref.innerHTML = `Unenrolled <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */

   } catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Todo add button functionality */
function todo_click(course_ref, button_ref) {
   try {
      FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.TODO);

      button_ref.innerHTML = `Add to list <i class="fa-solid fa-angle-right"></i>`;

      button_ref.onclick = null; /* Prevent spamming */

   }
   catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Todo remove button functionality */
function todo_click_remove(course_ref, button_ref) {
   try {
      FS_remove_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.TODO);

      button_ref.innerHTML = `Remove from list <i class="fa-solid fa-angle-right"></i>`;

      button_ref.onclick = null; /* Prevent spamming */

   } catch (error) { console.error(error); return; }

   update_dashboard();
}


export async function initialize_catalog() {
   const search_course = document.getElementById("search-box-course");
   const subject_filter = document.getElementById("subject-filter");
   const credithour_filter = document.getElementById("credithour-filter");
   const level_filter = document.getElementById("level-filter");
   const back_course = document.getElementById("back-course");

   const applyfilter_btn = document.getElementById("apply-filter");

   all_courses = await FS_map_all_courses();
   all_courses_list = Array.from(all_courses.values());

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

      /* This is to match format of filter_courses() */
      const filtered_courses = filter_courses(all_courses_list, filters);
      const filtered_ids = filtered_courses.map(c => `${c.subject}-${c.course_number}`);

      render_courses(filtered_ids, "course-catalog");
   });

   const key_array = Array.from(all_courses.keys());
   render_courses(key_array, "course-catalog");
}


/* Renders course cards using an array of course IDs and a course map */
export function render_courses(courseids, container_id) {
   const container = document.getElementById(container_id);

   // Clear existing content
   container.innerHTML = "";

   if (!courseids || courseids.length === 0) {
      container.innerHTML = "<p class='empty'>No courses found.</p>";
      return;
   }

   const fragment = document.createDocumentFragment();

   courseids.forEach(id => {
      const course = all_courses.get(id);

      if (!course) return;

      const card = document.createElement("div");
      card.className = "card";

      const title = course.course_title || "Untitled Course";
      const subject = course.subject || "";
      const number = course.course_number || "";
      const credits = course.credits ?? "N/A";

      card.innerHTML = `
         <img src="${course.image}" alt="${title}" />
         <h2>${title}</h2>
         <ul class="course-stats">
            <li><i class="fa-solid fa-book-open"></i> ${subject} ${number}</li>
            <li><i class="fa-solid fa-clock"></i> ${credits}</li>
         </ul>
         <a class="view-course-btn">View Course <i class="fa-solid fa-angle-right"></i></a>
      `;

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



