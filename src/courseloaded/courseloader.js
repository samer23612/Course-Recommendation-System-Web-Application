const json_result = await fetch("/data/STMU Courses/Undergraduate/courses.json");
const json_data = await json_result.json();
const courses = json_data.all_courses;


export function get_course_json() {
   return json_data;
}



export function get_courses_by_subject(subject) {
   return courses.filter(c => c.subject === subject);
}