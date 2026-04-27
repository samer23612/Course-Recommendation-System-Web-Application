/* This is for scoring and linking keywords to questionaire responses */
const recommendationMap = {
   mainInterest: {
      tech: {
         subjects: ["CS", "IS", "FSC"],
         score: 25
      },
      business: {
         subjects: ["AC", "BA", "FN", "MK", "MN", "QM"],
         score: 25
      },
      science: {
         subjects: ["BIO", "BL", "CH", "SC"],
         score: 25
      },
      math: {
         subjects: ["MT", "ST"],
         score: 25
      },
      law: {
         subjects: ["CJ", "CR", "PO"],
         score: 25
      },
      social: {
         subjects: ["AN", "PS", "EC", "GR", "HS"],
         score: 25
      },
      finearts: {
         subjects: ["AR", "DM", "MU"],
         score: 25
      },
      language: {
         subjects: ["AB", "FR", "JP", "SP", "LN"],
         score: 25
      },
      engineering: {
         subjects: ["EG", "EI"],
         score: 25
      },
      health: {
         subjects: ["NU", "EX"],
         score: 25
      },
      humanities: {
         subjects: ["PL", "HU", "TH", "EN"],
         score: 25
      },
      education: {
         subjects: ["ED"],
         score: 25
      }
   },

   subInterest: {
      "data-ai-analytics": {
         subjects: ["CS", "IS", "ST", "QM", "BIO"],
         keywords: ["data", "analytics", "analysis", "algorithm", "statistics", "modeling", "quantitative"],
         subjectScore: 20,
         keywordScore: 8
      },
      "software-development": {
         subjects: ["CS", "IS"],
         keywords: ["software", "programming", "development", "application", "systems"],
         subjectScore: 20,
         keywordScore: 8
      },
      "cybersecurity-systems": {
         subjects: ["CS", "IS"],
         keywords: ["security", "systems", "network", "computer"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-computing": {
         subjects: ["CS", "IS"],
         keywords: ["computing", "software", "systems"],
         subjectScore: 15,
         keywordScore: 6
      }
   },

   styleInterest: {
      "building-applications": {
         keywords: ["application", "software", "programming", "development", "project", "design"],
         keywordScore: 6
      },
      "solving-technical-problems": {
         keywords: ["analysis", "technical", "problem", "systems", "algorithm"],
         keywordScore: 6
      },
      "working-with-data": {
         keywords: ["data", "analytics", "statistics", "modeling", "quantitative"],
         keywordScore: 6
      },
      "learning-how-computers-work": {
         keywords: ["computer", "systems", "architecture", "low-level"],
         keywordScore: 6
      }
   }
};

/* for building course keys for hashmap */
function getCourseRef(course) {
   return `${String(course.subject).trim()}-${String(course.course_number).trim()}`;
}

/* returns if a course is in one of the users course lists, enrolled, completed, or todo */
function userAlreadyHasCourse(courseRef, userData) {
   const enrolled = userData.courses?.enrolled ?? [];
   const completed = userData.courses?.completed ?? [];
   const todo = userData.courses?.todo ?? [];

   return (
      enrolled.includes(courseRef) ||
      completed.includes(courseRef) ||
      todo.includes(courseRef)
   );
}

function yearLevelScore(course, onboarding) {
   if (!onboarding?.year) return 0;

   const level = String(course.level ?? "").toLowerCase();

   switch (onboarding.year) {
      case "freshman":
         if (level === "introductory") return 18;
         if (level === "intermediate") return 5;
         if (level === "advanced") return -25;
         break;

      case "sophomore":
         if (level === "introductory") return 8;
         if (level === "intermediate") return 18;
         if (level === "advanced") return -10;
         break;

      case "junior":
         if (level === "intermediate") return 15;
         if (level === "advanced") return 12;
         if (level === "introductory") return -5;
         break;

      case "senior":
         if (level === "advanced") return 18;
         if (level === "intermediate") return 8;
         if (level === "introductory") return -10;
         break;
   }

   return 0;
}

/* checks if course is overworkload preference */
function passesWorkload(course, onboarding) {
   const credits = Number(course.credits);

   if (!onboarding) return true;

   if (onboarding.courseLoad === "1-2") {
      return credits <= 4;
   }

   if (onboarding.courseLoad === "3-4") {
      return credits <= 4;
   }

   if (onboarding.courseLoad === "5-6") {
      return credits <= 3;
   }

   return true;
}

/* scores based on how difficult user wants a course */
function workloadScore(course, onboarding) {
   let score = 0;
   const credits = Number(course.credits);

   if (!onboarding) return score;

   if (onboarding.weeklyHours === "less-than-5") {
      if (credits <= 2) score += 15;
      if (course.level === "introductory") score += 10;
      if (course.level === "advanced") score -= 20;
   }

   if (onboarding.weeklyHours === "5-10") {
      if (credits <= 3) score += 10;
      if (course.level === "introductory") score += 8;
   }

   if (onboarding.weeklyHours === "10-20") {
      if (credits >= 3) score += 8;
      if (course.level === "intermediate") score += 8;
   }

   if (onboarding.weeklyHours === "20-plus") {
      if (course.level === "advanced") score += 12;
      if (credits >= 3) score += 8;
   }

   return score;
}

/* filtering uses recommendationMap by filtering using keywords and workload preferences */
function scoreCourse(course, courseRef, onboarding, userData) {
   if (!onboarding) return 0;

   if (userAlreadyHasCourse(courseRef, userData)) {
      return -Infinity;
   }

   if (!passesWorkload(course, onboarding)) {
      return -Infinity;
   }

   let score = 0;

   const text = `${course.course_title ?? ""} ${course.description ?? ""}`.toLowerCase();

   const mainConfig = recommendationMap.mainInterest[onboarding.mainInterest];
   const subConfig = recommendationMap.subInterest[onboarding.subInterest];
   const styleConfig = recommendationMap.styleInterest[onboarding.styleInterest];

   if (mainConfig?.subjects.includes(course.subject)) {
      score += mainConfig.score;
   }

   if (subConfig?.subjects.includes(course.subject)) {
      score += subConfig.subjectScore;
   }

   if (subConfig?.keywords) {
      for (const keyword of subConfig.keywords) {
         if (text.includes(keyword.toLowerCase())) {
            score += subConfig.keywordScore;
         }
      }
   }

   if (styleConfig?.keywords) {
      for (const keyword of styleConfig.keywords) {
         if (text.includes(keyword.toLowerCase())) {
            score += styleConfig.keywordScore;
         }
      }
   }

   score += workloadScore(course, onboarding);

   score += workloadScore(course, onboarding);
   score += yearLevelScore(course, onboarding);


   return score;
}

export function getRecommendedCourseRefs(allCoursesList, userData, limit = 10) {
   const onboarding = userData.on_boarding;

   console.log(onboarding);

   if (!onboarding) {
      return [];
   }

   const scoredCourses = [];

   for (const course of allCoursesList) {
      const courseRef = getCourseRef(course);
      const score = scoreCourse(course, courseRef, onboarding, userData);

      if (score > 0) {
         scoredCourses.push({
            courseRef,
            score
         });
      }
   }

   scoredCourses.sort((a, b) => b.score - a.score);

   return scoredCourses
      .slice(0, limit)
      .map(item => item.courseRef);
}