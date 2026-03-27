
import { get_course_json } from "./courseloaded/courseloader";

function showcourse_popup(course) {
  const popup = document.getElementById("popup");
  const popup_couse_name = document.getElementById("popup-course-name");
  const popup_course_desc = document.getElementById("popup-course-desc");
  const popup_course_subject = document.getElementById("popup-course-subject");
  const popup_course_hours = document.getElementById("popup-course-hours");

  popup_couse_name.textContent = `${course.course_title}`;
  popup_course_desc.textContent = `${course.description}`
  popup_course_subject.innerHTML = `<i class="fa-solid fa-book-open"></i> ${course.subject} ${course.course_number}`
  popup_course_hours.innerHTML = `<i class="fa-solid fa-clock"></i> ${course.credits} Credit Hours`
  popup.classList.add("active")
}


export function initialize_catalog() {
  const search_course = document.getElementById("search-box-course");
  const subject_filter = document.getElementById("subject-filter");
  const credithour_filter = document.getElementById("credithour-filter");
  const level_filter = document.getElementById("level-filter");
  const back_course = document.getElementById("back-course");

  const applyfilter_btn = document.getElementById("apply-filter");

  back_course.addEventListener("click", (e) => {
    e.preventDefault();

    const popup = document.getElementById("popup");
    popup.classList.remove("active");
  });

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



export function render_courses(courses) {
  const container = document.getElementById("course-catalog");

  container.innerHTML = ""; // clear existing cards

  courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("card");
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
    })

    container.appendChild(card);
  });
}


export function filter_courses(filters) {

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



