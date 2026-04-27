import { require_login } from "./firebase/firebase_auth";
import { FB_AUTH } from "./firebase/firebase_init";
import { FS_add_preferences } from "./firebase/firebase_store";

const onboardingTree = {
   tech: {
      label: "Computer Science / Technology",
      question2: {
         text: "What interests you most in technology?",
         note: "Pick the option that best matches what you want out of tech courses.",
         options: [
            { value: "software-development", label: "Software development" },
            { value: "cybersecurity-systems", label: "Cybersecurity / systems" },
            { value: "data-ai-analytics", label: "Data / AI / analytics" },
            { value: "general-computing", label: "General computing" }
         ]
      },
      question3: {
         text: "What sounds most appealing?",
         note: "This helps narrow the recommendation style inside technology.",
         options: [
            { value: "building-applications", label: "Building applications" },
            { value: "solving-technical-problems", label: "Solving technical problems" },
            { value: "working-with-data", label: "Working with data" },
            { value: "learning-how-computers-work", label: "Learning how computers work" }
         ]
      }
   },

   business: {
      label: "Business",
      question2: {
         text: "Which area of business interests you most?",
         note: "This keeps the onboarding simple but more specific than just business.",
         options: [
            { value: "accounting-finance", label: "Accounting / finance" },
            { value: "management-leadership", label: "Management / leadership" },
            { value: "marketing", label: "Marketing" },
            { value: "general-business", label: "General business" }
         ]
      },
      question3: {
         text: "What do you want most from business courses?",
         note: "This helps prioritize the type of business courses later.",
         options: [
            { value: "practical-workplace-skills", label: "Practical workplace skills" },
            { value: "understanding-businesses", label: "Understanding how businesses run" },
            { value: "numbers-money", label: "Working with numbers and money" },
            { value: "strategy-leadership", label: "Learning strategy and leadership" }
         ]
      }
   },

   science: {
      label: "Natural Science",
      question2: {
         text: "Which science area interests you most?",
         note: "This can later drive subject boosts and keyword scoring.",
         options: [
            { value: "biology-life-science", label: "Biology / life science" },
            { value: "chemistry", label: "Chemistry" },
            { value: "lab-based-science", label: "Lab-based science" },
            { value: "general-science", label: "General science" }
         ]
      },
      question3: {
         text: "What kind of science learning do you prefer?",
         note: "This helps distinguish broad science interest from a hands-on lab preference.",
         options: [
            { value: "hands-on-labs", label: "Hands-on labs" },
            { value: "understanding-living-systems", label: "Understanding living systems" },
            { value: "analyzing-scientific-data", label: "Analyzing scientific data" },
            { value: "broad-science-knowledge", label: "Broad science knowledge" }
         ]
      }
   },

   math: {
      label: "Math / Statistics",
      question2: {
         text: "What type of math-related courses interest you most?",
         note: "This helps separate pure math from data-heavy interests.",
         options: [
            { value: "pure-math", label: "Pure math" },
            { value: "statistics-probability", label: "Statistics / probability" },
            { value: "applied-math", label: "Applied math" },
            { value: "data-quantitative-reasoning", label: "Data and quantitative reasoning" }
         ]
      },
      question3: {
         text: "What do you like most about math courses?",
         note: "This can later influence how you rank similar courses.",
         options: [
            { value: "solving-hard-problems", label: "Solving hard problems" },
            { value: "numbers-models", label: "Working with numbers and models" },
            { value: "understanding-patterns", label: "Understanding patterns" },
            { value: "using-data-to-decide", label: "Using data to make decisions" }
         ]
      }
   },

   law: {
      label: "Law / Criminal Justice",
      question2: {
         text: "What interests you most in this area?",
         note: "This helps split policy interest from justice-system interest.",
         options: [
            { value: "criminal-justice", label: "Criminal justice" },
            { value: "law-legal-systems", label: "Law / legal systems" },
            { value: "public-policy-government", label: "Public policy / government" },
            { value: "general-justice-issues", label: "General justice issues" }
         ]
      },
      question3: {
         text: "What do you want from these courses?",
         note: "This can later affect ranking logic inside this branch.",
         options: [
            { value: "understanding-legal-system", label: "Understanding the legal system" },
            { value: "studying-crime-justice", label: "Studying crime and justice" },
            { value: "exploring-policy-government", label: "Exploring policy and government" },
            { value: "law-related-career", label: "Preparing for a law-related career" }
         ]
      }
   },

   social: {
      label: "Social Science",
      question2: {
         text: "Which social science area interests you most?",
         note: "This keeps the branch broad enough to stay usable.",
         options: [
            { value: "psychology", label: "Psychology" },
            { value: "anthropology-culture", label: "Anthropology / culture" },
            { value: "economics", label: "Economics" },
            { value: "history-society", label: "History / society" }
         ]
      },
      question3: {
         text: "What do you enjoy most?",
         note: "This helps differentiate people-focused from society-focused choices.",
         options: [
            { value: "understanding-people", label: "Understanding people" },
            { value: "understanding-societies-culture", label: "Understanding societies and culture" },
            { value: "studying-behavior-ideas", label: "Studying behavior and ideas" },
            { value: "looking-at-social-trends", label: "Looking at social trends" }
         ]
      }
   },

   finearts: {
      label: "Fine Arts",
      question2: {
         text: "What kind of arts courses interest you most?",
         note: "This narrows visual art, music, and theatre into separate paths.",
         options: [
            { value: "visual-art-design", label: "Visual art / design" },
            { value: "music", label: "Music" },
            { value: "theatre-performance", label: "Theatre / performance" },
            { value: "general-creative-courses", label: "General creative courses" }
         ]
      },
      question3: {
         text: "What sounds best to you?",
         note: "This helps later when ranking creative courses.",
         options: [
            { value: "creating-artwork", label: "Creating artwork" },
            { value: "performing", label: "Performing" },
            { value: "learning-artistic-technique", label: "Learning artistic technique" },
            { value: "exploring-creative-expression", label: "Exploring creative expression" }
         ]
      }
   },

   language: {
      label: "Languages",
      question2: {
         text: "Which type of language study interests you most?",
         note: "This can later map to your school's language subject codes.",
         options: [
            { value: "spanish", label: "Spanish" },
            { value: "french", label: "French" },
            { value: "arabic", label: "Arabic" },
            { value: "japanese", label: "Japanese" },
            { value: "language-general", label: "Language learning in general" }
         ]
      },
      question3: {
         text: "What do you want from language courses?",
         note: "This distinguishes communication goals from cultural or foundational goals.",
         options: [
            { value: "speaking-communication", label: "Speaking and communication" },
            { value: "reading-writing", label: "Reading and writing" },
            { value: "learning-about-culture", label: "Learning about culture" },
            { value: "building-language-fundamentals", label: "Building language fundamentals" }
         ]
      }
   },

   engineering: {
      label: "Engineering",
      question2: {
         text: "What area of engineering interests you most?",
         note: "This gives the onboarding more depth without overcomplicating it.",
         options: [
            { value: "computer-technology-related", label: "Computer / technology-related" },
            { value: "electrical-systems", label: "Electrical / systems" },
            { value: "general-engineering", label: "General engineering" },
            { value: "problem-solving-design", label: "Problem-solving and design" }
         ]
      },
      question3: {
         text: "What do you want most from engineering courses?",
         note: "This can later affect keyword and subject boosting.",
         options: [
            { value: "building-designing-things", label: "Building and designing things" },
            { value: "solving-technical-problems", label: "Solving technical problems" },
            { value: "understanding-systems", label: "Understanding systems" },
            { value: "applying-math-science", label: "Applying math and science" }
         ]
      }
   },

   health: {
      label: "Health / Nursing",
      question2: {
         text: "What interests you most in health-related courses?",
         note: "This separates patient-focused interests from body/science-focused interests.",
         options: [
            { value: "nursing-patient-care", label: "Nursing / patient care" },
            { value: "human-body-anatomy", label: "Human body / anatomy" },
            { value: "exercise-sports-science", label: "Exercise / sports science" },
            { value: "general-health-science", label: "General health science" }
         ]
      },
      question3: {
         text: "What type of learning do you prefer?",
         note: "This can later influence hands-on or science-focused recommendations.",
         options: [
            { value: "practical-clinical-learning", label: "Practical / clinical learning" },
            { value: "understanding-human-body", label: "Understanding the human body" },
            { value: "health-wellness", label: "Health and wellness" },
            { value: "applied-science", label: "Applied science" }
         ]
      }
   },

   humanities: {
      label: "Humanities",
      question2: {
         text: "Which humanities area interests you most?",
         note: "This keeps philosophy and theology separate from broad humanities.",
         options: [
            { value: "philosophy", label: "Philosophy" },
            { value: "theology-religion", label: "Theology / religion" },
            { value: "broad-humanities", label: "Broad humanities" },
            { value: "reading-ideas", label: "Reading and ideas" }
         ]
      },
      question3: {
         text: "What do you enjoy most in these courses?",
         note: "This helps distinguish idea-driven from discussion-driven interests.",
         options: [
            { value: "big-questions-ideas", label: "Big questions and ideas" },
            { value: "reading-discussion", label: "Reading and discussion" },
            { value: "ethics-meaning", label: "Ethics and meaning" },
            { value: "understanding-human-thought", label: "Understanding human thought" }
         ]
      }
   },

   education: {
      label: "Education",
      question2: {
         text: "What interests you most about education courses?",
         note: "This keeps the branch focused on teaching and student development.",
         options: [
            { value: "teaching-instruction", label: "Teaching and instruction" },
            { value: "child-student-development", label: "Child / student development" },
            { value: "classroom-practice", label: "Classroom practice" },
            { value: "general-education-studies", label: "General education studies" }
         ]
      },
      question3: {
         text: "What do you want from education courses?",
         note: "This helps later when you build the backend recommendation logic.",
         options: [
            { value: "learning-how-to-teach", label: "Learning how to teach" },
            { value: "understanding-students", label: "Understanding students" },
            { value: "building-practical-teaching-skills", label: "Building practical teaching skills" },
            { value: "exploring-education-systems", label: "Exploring education systems" }
         ]
      }
   }
};

const mainQuestion = {
   text: "What subject area are you most interested in?",
   note: "Pick one broad area. The next questions will go deeper based on this choice.",
   options: [
      { value: "tech", label: "Computer Science / Technology" },
      { value: "business", label: "Business" },
      { value: "science", label: "Natural Science" },
      { value: "math", label: "Math / Statistics" },
      { value: "law", label: "Law / Criminal Justice" },
      { value: "social", label: "Social Science" },
      { value: "finearts", label: "Fine Arts" },
      { value: "language", label: "Languages" },
      { value: "engineering", label: "Engineering" },
      { value: "health", label: "Health / Nursing" },
      { value: "humanities", label: "Humanities" },
      { value: "education", label: "Education" }
   ]
};


const extraQuestions = [
   {
      key: "courseLoad",
      text: "How many courses are you planning to take?",
      note: "This helps estimate how many recommendations should fit your schedule.",
      options: [
         { value: "1-2", label: "1–2 courses" },
         { value: "3-4", label: "3–4 courses" },
         { value: "5-6", label: "5–6 courses" }
      ]
   },
   {
      key: "weeklyHours",
      text: "How many hours per week can you commit?",
      note: "This helps estimate workload fit.",
      options: [
         { value: "less-than-5", label: "Less than 5 hours" },
         { value: "5-10", label: "5–10 hours" },
         { value: "10-20", label: "10–20 hours" },
         { value: "20-plus", label: "20+ hours" }
      ]
   },
   {
      key: "year",
      text: "What year are you in?",
      note: "This helps recommend courses that better match your current academic level.",
      options: [
         { value: "freshman", label: "Freshman" },
         { value: "sophomore", label: "Sophomore" },
         { value: "junior", label: "Junior" },
         { value: "senior", label: "Senior" }
      ]
   }
];

const state = {
   step: 1,
   mainInterest: null,
   subInterest: null,
   styleInterest: null,
   courseLoad: null,
   weeklyHours: null,
   year: null
};

let payload = null;

const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const questionView = document.getElementById("questionView");
const summaryView = document.getElementById("summaryView");

const questionText = document.getElementById("questionText");
const questionNote = document.getElementById("questionNote");
const optionsContainer = document.getElementById("optionsContainer");

const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

const summaryMain = document.getElementById("summaryMain");
const summarySub = document.getElementById("summarySub");
const summaryStyle = document.getElementById("summaryStyle");
const summaryJson = document.getElementById("summaryJson");

const restartBtn = document.getElementById("restartBtn");
const finishBtn = document.getElementById("finishBtn");

function getCurrentValue() {
   if (state.step === 1) return state.mainInterest;
   if (state.step === 2) return state.subInterest;
   if (state.step === 3) return state.styleInterest;
   if (state.step === 4) return state.courseLoad;
   if (state.step === 5) return state.weeklyHours;
   if (state.step === 6) return state.year;

   return null;
}

function setCurrentValue(value) {
   if (state.step === 1) {
      state.mainInterest = value;
      state.subInterest = null;
      state.styleInterest = null;
   } else if (state.step === 2) {
      state.subInterest = value;
   } else if (state.step === 3) {
      state.styleInterest = value;
   } else if (state.step === 4) {
      state.courseLoad = value;
   } else if (state.step === 5) {
      state.weeklyHours = value;
   } else if (state.step === 6) {
      state.year = value;
   }
}

const TOTAL_STEPS = 6;

/* updates the progress bar */
function updateProgress() {
   const percent = Math.round((state.step / TOTAL_STEPS) * 100);

   progressText.textContent = `Question ${state.step} of ${TOTAL_STEPS}`;
   progressPercent.textContent = `${percent}%`;
   progressFill.style.width = `${percent}%`;
}

/* Renders which question you're on */
function renderQuestion() {
   const question = getCurrentQuestion();
   const selectedValue = getCurrentValue();

   updateProgress();

   questionText.textContent = question.text;
   questionNote.textContent = question.note;
   optionsContainer.innerHTML = "";

   question.options.forEach(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-btn";
      button.textContent = option.label;

      if (selectedValue === option.value) {
         button.classList.add("selected");
      }

      button.addEventListener("click", () => {
         setCurrentValue(option.value);
         renderQuestion();
      });

      optionsContainer.appendChild(button);
   });

   backBtn.disabled = state.step === 1;
   nextBtn.disabled = !selectedValue;
}

function getLabel(options, value) {
   return options.find(option => option.value === value)?.label || "";
}

function getCurrentQuestion() {
   if (state.step === 1) return mainQuestion;

   const branch = onboardingTree[state.mainInterest];

   if (state.step === 2) return branch.question2;
   if (state.step === 3) return branch.question3;
   if (state.step === 4) return extraQuestions[0]; // course load
   if (state.step === 5) return extraQuestions[1]; // weekly hours
   if (state.step === 6) return extraQuestions[2]; // year

   return null;
}

/* Renders the summary to the user */
function renderSummary() {
   const branch = onboardingTree[state.mainInterest];
   const mainLabel = getLabel(mainQuestion.options, state.mainInterest);
   const subLabel = getLabel(branch.question2.options, state.subInterest);
   const styleLabel = getLabel(branch.question3.options, state.styleInterest);

   summaryMain.textContent = mainLabel;
   summarySub.textContent = subLabel;
   summaryStyle.textContent = styleLabel;


   /* Im going to store this in firebase */
   payload = {
      mainInterest: state.mainInterest,
      subInterest: state.subInterest,
      styleInterest: state.styleInterest,
      courseLoad: state.courseLoad,
      weeklyHours: state.weeklyHours,
      year: state.year,

      mainInterestLabel: mainLabel,
      subInterestLabel: subLabel,
      styleInterestLabel: styleLabel
   };

   summaryJson.textContent = JSON.stringify(payload, null, 2);

   questionView.classList.add("hidden");
   summaryView.classList.add("active");

   progressText.textContent = "Complete";
   progressPercent.textContent = "100%";
   progressFill.style.width = "100%";
}

nextBtn.addEventListener("click", () => {
   if (!getCurrentValue()) return;

   if (state.step < TOTAL_STEPS) {
      state.step += 1;
      renderQuestion();
   } else {
      renderSummary();
   }
});

backBtn.addEventListener("click", () => {
   if (state.step === 1) return;
   state.step -= 1;
   renderQuestion();
});

restartBtn.addEventListener("click", () => {
   state.step = 1;
   state.mainInterest = null;
   state.subInterest = null;
   state.styleInterest = null;
   state.courseLoad = null;
   state.weeklyHours = null;
   state.year = null;

   summaryView.classList.remove("active");
   questionView.classList.remove("hidden");

   renderQuestion();
});

finishBtn.addEventListener("click", async () => {
   await FS_add_preferences(FB_AUTH.currentUser.uid, payload);
   window.location.href = '/pages/dashboard.html';
});

require_login(renderQuestion);

// if (FB_AUTH.currentUser.uid){
//   renderQuestion();
// } else {
//   alert("You are not authed to access this page");
// }