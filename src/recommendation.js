import { require_login } from "./firebase/firebase_auth";

require_login(updateProgress);

const form = document.getElementById("quizForm");
const resultText = document.getElementById("resultText");
const chipList = document.getElementById("chipList");
const progressBar = document.getElementById("progressBar");

const requiredNames = ["goal", "subject", "level", "time", "device"];

function updateProgress() {
   let done = 0;

   // radios + select
   requiredNames.forEach((name) => {
      const field = form.elements[name];
      if (!field) return;

      if (field.type === "select-one") {
         if (field.value) done++;
      } else {
         const checked = form.querySelector(`input[name="${name}"]:checked`);
         if (checked) done++;
      }
   });

   const percent = Math.round((done / requiredNames.length) * 100);
   progressBar.style.width = percent + "%";
}

form.addEventListener("change", updateProgress);

form.addEventListener("submit", function (e) {
   e.preventDefault();

   const goal = form.elements["goal"].value;
   const subject = form.elements["subject"].value;
   const level = form.elements["level"].value;
   const time = form.elements["time"].value;

   // collect checkboxes
   const styles = [...form.querySelectorAll('input[name="style"]:checked')].map(x => x.value);

   // simple demo logic (replace later with your model)
   const recs = [];

   if (subject === "cs") {
      if (level === "beginner") recs.push("Intro to Python", "Web Basics (HTML/CSS)", "Problem Solving 101");
      else if (level === "intermediate") recs.push("Data Structures", "JavaScript Projects", "Git & GitHub");
      else recs.push("Algorithms", "System Design", "Full-Stack Capstone");
   }

   if (subject === "data") {
      if (level === "beginner") recs.push("Data Science Basics", "Python for Data", "Excel → Pandas");
      else if (level === "intermediate") recs.push("Machine Learning", "Data Visualization", "SQL for Analytics");
      else recs.push("Deep Learning", "MLOps Foundations", "Research Paper Reading");
   }

   if (subject === "math") {
      recs.push("Algebra Refresher", "Functions & Graphs", "Statistics Fundamentals");
   }

   if (subject === "design") {
      recs.push("UX Basics", "UI Design for Web", "Figma Mini Projects");
   }

   if (subject === "business") {
      recs.push("Business Fundamentals", "Project Management", "Presentation Skills");
   }

   if (subject === "language") {
      recs.push("Academic Writing", "Speaking Practice", "Vocabulary Builder");
   }

   // time-based adjustment
   if (time === "1-3") recs.unshift("Quick Starter Course (2 hrs)");
   if (time === "12+") recs.push("Weekly Portfolio Project");

   // style-based adjustment
   if (styles.includes("projects")) recs.unshift("Hands-on Project Track");
   if (styles.includes("quizzes")) recs.push("Practice & Quiz Pack");

   const top = recs.slice(0, 6);

   resultText.textContent =
      "Based on your answers, here are your best-matching course tracks:";

   chipList.innerHTML = "";
   top.forEach((t) => {
      const span = document.createElement("span");
      span.className = "chip";
      span.textContent = t;
      chipList.appendChild(span);
   });

   document.getElementById("resultBox").scrollIntoView({ behavior: "smooth", block: "start" });
});

function resetForm() {
   form.reset();
   chipList.innerHTML = "";
   resultText.textContent = "Fill the questionnaire and click “Get Recommendations”.";
   progressBar.style.width = "0%";
}
