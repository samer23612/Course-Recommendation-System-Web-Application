/* 
    courselsit.js
    2-4-26

    Java Script file handeling course list tab on the dashboard!
    Isaac C.
*/

import { DASH_USER_DATA, update_dashboard } from "./dashboard";
import { FB_AUTH } from "./firebase/firebase_init";
import { FS_add_user_course_entry, FS_map_all_courses, FS_get_subjects, USER_COURSE_FIELD, FS_remove_user_course_entry } from "./firebase/firebase_store";

export let all_courses;      /* Map of all courses COURSE_ID: { course obj } */
export let all_courses_list; /* Courses stored in a list for filtering */
let filters;          /* Object of filters for course list */


export async function initialize_catalog() {
   const search_course = document.getElementById("search-box-course");
   const subject_filter = document.getElementById("subject-filter");
   const credithour_filter = document.getElementById("credithour-filter");
   const level_filter = document.getElementById("level-filter");
   const back_course = document.getElementById("back-course");

   const applyfilter_btn = document.getElementById("apply-filter");


   /* set the course lists */
   all_courses = await FS_map_all_courses();
   all_courses_list = Array.from(all_courses.values());

   const subjects = await FS_get_subjects();
   const key_array = Array.from(all_courses.keys());

   back_course.addEventListener("click", (e) => {
      e.preventDefault();
      const popup = document.getElementById("popup");
      popup.classList.remove("active");
   });

   /* Populate the subject selector */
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

function showcourse_popup(course) {
   const course_ref = `${course.subject}-${course.course_number}`;               /* Course reference used for look up in hashmap */
   const popup = document.getElementById("popup");                               /* The whole pop up element */
   const popup_couse_name = document.getElementById("popup-course-name");        /* Course name text */
   const popup_course_desc = document.getElementById("popup-course-desc");       /* Course desc text */
   const popup_course_subject = document.getElementById("popup-course-subject"); /* Course subject li */
   const popup_course_hours = document.getElementById("popup-course-hours");
   const popup_imagepreview = document.getElementById("image-preview");          /* The course image preview window */
   const user_course_stats = document.getElementById("user-course-stats");       /* This is the list of tags i.e Enrolled, Completed etc */

   const button_container = document.getElementById("preview-buttons");
   button_container.innerHTML = ``;

   /* Setting the values of the course name and desc etc */
   popup_couse_name.textContent = `${course.course_title}`;
   popup_course_desc.textContent = `${course.description}`;
   popup_course_subject.innerHTML = `<i class="fa-solid fa-book-open"></i> ${course.subject} ${course.course_number}`;
   popup_course_hours.innerHTML = `<i class="fa-solid fa-clock"></i> ${course.credits} Credit Hours`;
   popup.classList.add("active"); /* Make popup active */

   /* Clear tags of course */
   user_course_stats.innerHTML = ``;

   /* Sets image to preview */
   popup_imagepreview.src = course.image;

   const user_is_enrolled = DASH_USER_DATA.courses.enrolled.includes(course_ref); /* Check if user is in course */
   const course_in_todo = DASH_USER_DATA.courses.todo.includes(course_ref);       /* Check if course is in users todo list */
   const course_is_completed = DASH_USER_DATA.courses.completed.includes(course_ref);

   if (course_is_completed) {
      const enroll_btn = document.createElement(`button`);

      enroll_btn.innerHTML = `Mark as not completed <i class="fa-solid fa-angle-right"></i>`;
      enroll_btn.classList.add("remove");
      enroll_btn.classList.add("view-course-btn");
      enroll_btn.onclick = () => complete_remove(course_ref, enroll_btn);

      button_container.appendChild(enroll_btn);
      return;
   }

   /* For adding functionality/styling to buttons in course overlay */
   if (!user_is_enrolled) {
      const enroll_btn = document.createElement(`button`);

      enroll_btn.innerHTML = `Enroll <i class="fa-solid fa-angle-right"></i>`;
      enroll_btn.classList.add("add");
      enroll_btn.classList.add("view-course-btn");
      enroll_btn.onclick = () => enroll_click(course_ref, enroll_btn);

      button_container.appendChild(enroll_btn);

      const tag = document.createElement('li');
      tag.innerHTML = `<i class="fa-solid fa-x"></i> Not Enrolled`;
      user_course_stats.appendChild(tag);
   } else {
      const unenroll_btn = document.createElement(`button`);
      const complete_btn = document.createElement('button');

      unenroll_btn.innerHTML = `Unenroll <i class="fa-solid fa-angle-right"></i>`;
      unenroll_btn.classList.add("remove");
      unenroll_btn.classList.add("view-course-btn");
      unenroll_btn.onclick = () => unenroll_click(course_ref, unenroll_btn, complete_btn);

      complete_btn.innerHTML = `Complete Course <i class="fa-solid fa-angle-right"></i>`;
      complete_btn.classList.add("complete");
      complete_btn.classList.add("view-course-btn");
      complete_btn.onclick = () => complete_click(course_ref, complete_btn, unenroll_btn);

      button_container.appendChild(unenroll_btn);
      button_container.appendChild(complete_btn);

      /* Add tag to it */
      const tag = document.createElement('li');
      tag.innerHTML = `<i class="fa-solid fa-spinner"></i> Enrolled`;
      user_course_stats.appendChild(tag);
   }

   if (!course_in_todo) {
      const todo_add_btn = document.createElement(`button`);

      todo_add_btn.innerHTML = `Add to list <i class="fa-solid fa-angle-right"></i>`;
      todo_add_btn.classList.add("add");
      todo_add_btn.classList.add("view-course-btn");
      todo_add_btn.onclick = () => todo_click(course_ref, todo_add_btn);

      button_container.appendChild(todo_add_btn);
   } else {
      const todo_rm_btn = document.createElement(`button`);

      todo_rm_btn.innerHTML = `Remove from list <i class="fa-solid fa-angle-right"></i>`;
      todo_rm_btn.classList.add("remove");
      todo_rm_btn.classList.add("view-course-btn");
      todo_rm_btn.onclick = () => todo_click_remove(course_ref, todo_rm_btn);

      button_container.appendChild(todo_rm_btn);

      const tag = document.createElement('li');
      tag.innerHTML = `<i class="fa-solid fa-spinner"></i> In List`;
      user_course_stats.appendChild(tag);
   }


   /* Add the tag of the course level */
   const level_tag = document.createElement('li');
   level_tag.innerHTML = `<i class="fa-solid fa-brain"></i> ${course.level}`;
   user_course_stats.appendChild(level_tag);
}

/* Enroll button funtionality */
function complete_click(course_ref, button_ref, unenroll_btn) {
   try {
      FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.COMPLETED);
      FS_remove_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.ENROLL);

      //unenroll_btn.onclick = null /* prevents user from unenrolling after completing */

      button_ref.innerHTML = `Marked as completed! <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */
   }
   catch (error) { console.error(error); return; }

   update_dashboard();
}

function complete_remove(course_ref, button_ref) {
   try {
      FS_remove_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.COMPLETED);

      button_ref.innerHTML = `Removed from completed list! <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */
   }
   catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Enroll button funtionality */
function enroll_click(course_ref, button_ref) {
   try {
      FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.ENROLL);

      button_ref.innerHTML = `Enrolled! <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */
   }
   catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Unenroll button functionality */
function unenroll_click(course_ref, button_ref, complete_btn) {
   try {
      FS_remove_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.ENROLL);

      button_ref.innerHTML = `Unenrolled! <i class="fa-solid fa-check"></i>`;

      complete_btn.onclick = null; /* prevent completing after unenrolling */
      button_ref.onclick = null;   /* Prevent spamming */

   } catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Todo add button functionality */
function todo_click(course_ref, button_ref) {
   try {
      FS_add_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.TODO);

      button_ref.innerHTML = `Addded to list! <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */

   }
   catch (error) { console.error(error); return; }

   update_dashboard();
}

/* Todo remove button functionality */
function todo_click_remove(course_ref, button_ref) {
   try {
      FS_remove_user_course_entry(FB_AUTH.currentUser.uid, course_ref, USER_COURSE_FIELD.TODO);

      button_ref.innerHTML = `Removed from list! <i class="fa-solid fa-check"></i>`;
      button_ref.onclick = null; /* Prevent spamming */

   } catch (error) { console.error(error); return; }

   update_dashboard();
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



