// recommendations.js

const subjectMeaningMap = {
   AB: { category: "language" },
   AC: { category: "business" },
   AE: { category: "data_stats" },
   AN: { category: "social_science" },
   AR: { category: "fine_arts" },

   BA: { category: "business" },
   BIO: { category: "bioinformatics" },
   BL: { category: "natural_science" },
   CH: { category: "natural_science" },

   CJ: { category: "law_criminal_justice" },
   CM: { category: "communication" },
   CR: { category: "law_criminal_justice" },
   CS: { category: "tech" },

   DM: { category: "fine_arts" },
   EC: { category: "business_social_science" },
   ED: { category: "education" },

   EG: { category: "engineering" },
   EI: { category: "business" },

   EN: { category: "humanities_writing" },
   ES: { category: "natural_science" },
   EX: { category: "health" },

   FN: { category: "business" },
   FR: { category: "language" },
   FSC: { category: "forensic_science" },

   FYE: { category: "general_studies" },
   GK: { category: "language" },
   GR: { category: "language" },

   HO: { category: "honors_general" },
   HS: { category: "humanities_social_science" },
   HU: { category: "humanities" },

   IB: { category: "business_global" },
   IGS: { category: "global_studies" },
   IS: { category: "general_studies" },

   JP: { category: "language" },
   KN: { category: "language" },
   LN: { category: "language" },
   LT: { category: "language" },

   MK: { category: "business" },
   MN: { category: "business" },
   MS: { category: "leadership" },
   MT: { category: "math" },
   MU: { category: "fine_arts" },

   ND: { category: "non_degree" },
   NU: { category: "health" },
   PE: { category: "health_fitness" },
   CPH: { category: "health_public" },

   PL: { category: "humanities" },
   PO: { category: "politics_government" },
   PR: { category: "language" },
   PS: { category: "social_science" },
   PY: { category: "natural_science" },

   QM: { category: "business_data" },
   SC: { category: "social_science" },
   SP: { category: "language" },
   ST: { category: "general_science" },
   TH: { category: "humanities_religion" }
};

const recommendationMap = {
   mainInterest: {
      tech: {
         categories: ["tech", "bioinformatics", "business_data"],
         score: 25
      },
      business: {
         categories: ["business", "business_data", "business_global", "business_social_science"],
         score: 25
      },
      science: {
         categories: ["natural_science", "bioinformatics", "forensic_science", "general_science"],
         score: 25
      },
      math: {
         categories: ["math", "data_stats", "business_data"],
         score: 25
      },
      law: {
         categories: ["law_criminal_justice", "politics_government"],
         score: 25
      },
      social: {
         categories: ["social_science", "business_social_science", "humanities_social_science", "global_studies"],
         score: 25
      },
      finearts: {
         categories: ["fine_arts"],
         score: 25
      },
      language: {
         categories: ["language"],
         score: 25
      },
      engineering: {
         categories: ["engineering"],
         score: 25
      },
      health: {
         categories: ["health", "health_public", "health_fitness"],
         score: 25
      },
      humanities: {
         categories: ["humanities", "humanities_writing", "humanities_religion"],
         score: 25
      },
      education: {
         categories: ["education"],
         score: 25
      }
   },

   subInterest: {
      "software-development": {
         categories: ["tech"],
         keywords: ["software", "programming", "development", "application", "systems", "code", "computer"],
         subjectScore: 20,
         keywordScore: 8
      },
      "cybersecurity-systems": {
         categories: ["tech"],
         keywords: ["security", "systems", "network", "computer", "architecture", "information"],
         subjectScore: 20,
         keywordScore: 8
      },
      "data-ai-analytics": {
         categories: ["tech", "business_data", "data_stats", "math", "bioinformatics"],
         keywords: ["data", "analytics", "analysis", "algorithm", "statistics", "modeling", "quantitative", "regression", "bioinformatics"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-computing": {
         categories: ["tech"],
         keywords: ["computing", "software", "systems", "computer", "programming"],
         subjectScore: 15,
         keywordScore: 6
      },

      "accounting-finance": {
         categories: ["business", "business_data"],
         keywords: ["accounting", "finance", "financial", "tax", "cost", "audit", "modeling"],
         subjectScore: 20,
         keywordScore: 8
      },
      "management-leadership": {
         categories: ["business", "leadership"],
         keywords: ["management", "leadership", "strategy", "organization", "professional"],
         subjectScore: 20,
         keywordScore: 8
      },
      marketing: {
         categories: ["business"],
         keywords: ["marketing", "consumer", "brand", "sales", "market"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-business": {
         categories: ["business", "business_global", "business_data"],
         keywords: ["business", "management", "professional", "enterprise", "strategy"],
         subjectScore: 15,
         keywordScore: 6
      },

      "biology-life-science": {
         categories: ["natural_science", "bioinformatics"],
         keywords: ["biology", "life", "cell", "molecular", "genetics", "organism", "genome"],
         subjectScore: 20,
         keywordScore: 8
      },
      chemistry: {
         categories: ["natural_science"],
         keywords: ["chemistry", "chemical", "organic", "laboratory", "reaction"],
         subjectScore: 20,
         keywordScore: 8
      },
      "lab-based-science": {
         categories: ["natural_science", "forensic_science", "bioinformatics"],
         keywords: ["lab", "laboratory", "experiment", "scientific", "research", "methods"],
         subjectScore: 18,
         keywordScore: 8
      },
      "general-science": {
         categories: ["natural_science", "general_science", "forensic_science"],
         keywords: ["science", "scientific", "research", "analysis"],
         subjectScore: 15,
         keywordScore: 6
      },

      "pure-math": {
         categories: ["math"],
         keywords: ["mathematics", "calculus", "algebra", "geometry", "proof"],
         subjectScore: 20,
         keywordScore: 8
      },
      "statistics-probability": {
         categories: ["math", "data_stats", "business_data"],
         keywords: ["statistics", "probability", "regression", "variance", "hypothesis", "quantitative"],
         subjectScore: 20,
         keywordScore: 8
      },
      "applied-math": {
         categories: ["math", "data_stats", "business_data"],
         keywords: ["applied", "modeling", "quantitative", "analysis", "statistics"],
         subjectScore: 18,
         keywordScore: 8
      },
      "data-quantitative-reasoning": {
         categories: ["data_stats", "business_data", "math"],
         keywords: ["data", "quantitative", "statistics", "analytics", "modeling"],
         subjectScore: 20,
         keywordScore: 8
      },

      "criminal-justice": {
         categories: ["law_criminal_justice"],
         keywords: ["criminal", "crime", "justice", "law", "court"],
         subjectScore: 20,
         keywordScore: 8
      },
      "law-legal-systems": {
         categories: ["law_criminal_justice", "politics_government"],
         keywords: ["law", "legal", "court", "policy", "government"],
         subjectScore: 20,
         keywordScore: 8
      },
      "public-policy-government": {
         categories: ["politics_government"],
         keywords: ["policy", "government", "political", "public", "law"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-justice-issues": {
         categories: ["law_criminal_justice", "politics_government"],
         keywords: ["justice", "crime", "law", "policy", "society"],
         subjectScore: 15,
         keywordScore: 6
      },

      psychology: {
         categories: ["social_science"],
         keywords: ["psychology", "behavior", "mental", "cognitive", "development"],
         subjectScore: 20,
         keywordScore: 8
      },
      "anthropology-culture": {
         categories: ["social_science"],
         keywords: ["anthropology", "culture", "society", "human", "civilization"],
         subjectScore: 20,
         keywordScore: 8
      },
      economics: {
         categories: ["business_social_science"],
         keywords: ["economics", "economic", "market", "finance", "policy"],
         subjectScore: 20,
         keywordScore: 8
      },
      "history-society": {
         categories: ["humanities_social_science", "social_science"],
         keywords: ["history", "society", "culture", "civilization", "historical"],
         subjectScore: 20,
         keywordScore: 8
      },

      "visual-art-design": {
         categories: ["fine_arts"],
         keywords: ["art", "design", "drawing", "painting", "photography", "studio", "visual"],
         subjectScore: 20,
         keywordScore: 8
      },
      music: {
         categories: ["fine_arts"],
         keywords: ["music", "musical", "performance", "instrument"],
         subjectScore: 20,
         keywordScore: 8
      },
      "theatre-performance": {
         categories: ["fine_arts"],
         keywords: ["theatre", "drama", "acting", "performance", "stage"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-creative-courses": {
         categories: ["fine_arts"],
         keywords: ["creative", "art", "design", "performance", "studio"],
         subjectScore: 15,
         keywordScore: 6
      },

      spanish: {
         categories: ["language"],
         keywords: ["spanish", "language", "culture", "speaking", "writing"],
         subjectScore: 20,
         keywordScore: 8
      },
      french: {
         categories: ["language"],
         keywords: ["french", "language", "culture", "speaking", "writing"],
         subjectScore: 20,
         keywordScore: 8
      },
      arabic: {
         categories: ["language"],
         keywords: ["arabic", "language", "culture", "speaking", "writing"],
         subjectScore: 20,
         keywordScore: 8
      },
      japanese: {
         categories: ["language"],
         keywords: ["japanese", "language", "culture", "speaking", "writing"],
         subjectScore: 20,
         keywordScore: 8
      },
      "language-general": {
         categories: ["language"],
         keywords: ["language", "culture", "speaking", "reading", "writing"],
         subjectScore: 15,
         keywordScore: 6
      },

      "computer-technology-related": {
         categories: ["engineering", "tech"],
         keywords: ["computer", "systems", "technical", "software", "engineering"],
         subjectScore: 20,
         keywordScore: 8
      },
      "electrical-systems": {
         categories: ["engineering"],
         keywords: ["electrical", "systems", "circuits", "technical"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-engineering": {
         categories: ["engineering"],
         keywords: ["engineering", "design", "applied", "technical"],
         subjectScore: 20,
         keywordScore: 8
      },
      "problem-solving-design": {
         categories: ["engineering"],
         keywords: ["design", "problem", "technical", "applied", "systems"],
         subjectScore: 20,
         keywordScore: 8
      },

      "nursing-patient-care": {
         categories: ["health"],
         keywords: ["nursing", "patient", "clinical", "health", "care"],
         subjectScore: 20,
         keywordScore: 8
      },
      "human-body-anatomy": {
         categories: ["health", "natural_science"],
         keywords: ["anatomy", "physiology", "human body", "health", "body"],
         subjectScore: 20,
         keywordScore: 8
      },
      "exercise-sports-science": {
         categories: ["health", "health_fitness"],
         keywords: ["exercise", "sport", "fitness", "health", "physical"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-health-science": {
         categories: ["health", "health_public", "health_fitness"],
         keywords: ["health", "clinical", "wellness", "public health"],
         subjectScore: 15,
         keywordScore: 6
      },

      philosophy: {
         categories: ["humanities"],
         keywords: ["philosophy", "ethics", "logic", "meaning", "thought"],
         subjectScore: 20,
         keywordScore: 8
      },
      "theology-religion": {
         categories: ["humanities_religion"],
         keywords: ["theology", "religion", "faith", "ethics", "god"],
         subjectScore: 20,
         keywordScore: 8
      },
      "broad-humanities": {
         categories: ["humanities", "humanities_writing", "humanities_social_science"],
         keywords: ["humanities", "culture", "history", "literature", "ideas"],
         subjectScore: 15,
         keywordScore: 6
      },
      "reading-ideas": {
         categories: ["humanities", "humanities_writing"],
         keywords: ["reading", "writing", "literature", "ideas", "discussion"],
         subjectScore: 15,
         keywordScore: 6
      },

      "teaching-instruction": {
         categories: ["education"],
         keywords: ["teaching", "instruction", "learning", "education", "classroom"],
         subjectScore: 20,
         keywordScore: 8
      },
      "child-student-development": {
         categories: ["education"],
         keywords: ["student", "child", "development", "learning", "education"],
         subjectScore: 20,
         keywordScore: 8
      },
      "classroom-practice": {
         categories: ["education"],
         keywords: ["classroom", "teaching", "instruction", "practice"],
         subjectScore: 20,
         keywordScore: 8
      },
      "general-education-studies": {
         categories: ["education"],
         keywords: ["education", "teaching", "learning", "school"],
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
         keywords: ["computer", "systems", "architecture", "hardware", "software"],
         keywordScore: 6
      },

      "practical-workplace-skills": {
         keywords: ["professional", "skills", "workplace", "management", "applied", "internship"],
         keywordScore: 6
      },
      "understanding-businesses": {
         keywords: ["business", "enterprise", "management", "organization", "operations"],
         keywordScore: 6
      },
      "numbers-money": {
         keywords: ["finance", "financial", "accounting", "tax", "cost", "money"],
         keywordScore: 6
      },
      "strategy-leadership": {
         keywords: ["strategy", "leadership", "management", "organization"],
         keywordScore: 6
      },

      "hands-on-labs": {
         keywords: ["lab", "laboratory", "hands-on", "experiment", "methods"],
         keywordScore: 6
      },
      "understanding-living-systems": {
         keywords: ["biology", "cell", "organism", "life", "physiology"],
         keywordScore: 6
      },
      "analyzing-scientific-data": {
         keywords: ["data", "analysis", "scientific", "statistics", "research"],
         keywordScore: 6
      },
      "broad-science-knowledge": {
         keywords: ["science", "scientific", "principles", "general"],
         keywordScore: 6
      },

      "solving-hard-problems": {
         keywords: ["problem", "proof", "analysis", "calculus", "advanced"],
         keywordScore: 6
      },
      "numbers-models": {
         keywords: ["numbers", "modeling", "quantitative", "statistics"],
         keywordScore: 6
      },
      "understanding-patterns": {
         keywords: ["patterns", "mathematics", "logic", "analysis"],
         keywordScore: 6
      },
      "using-data-to-decide": {
         keywords: ["data", "decision", "analytics", "statistics", "modeling"],
         keywordScore: 6
      }
   }
};

function getCourseRef(course) {
   if (course.id) return course.id;

   return `${String(course.subject).trim()}-${String(course.course_number).trim()}`;
}

function getCourseCategory(course) {
   return subjectMeaningMap[course.subject]?.category || "other";
}

function userAlreadyHasCourse(courseRef, userData) {
   const enrolled = userData?.courses?.enrolled ?? [];
   const completed = userData?.courses?.completed ?? [];
   const todo = userData?.courses?.todo ?? [];

   return (
      enrolled.includes(courseRef) ||
      completed.includes(courseRef) ||
      todo.includes(courseRef)
   );
}

function passesWorkload(course, onboarding) {
   if (!onboarding) return true;

   const credits = Number(course.credits);

   if (Number.isNaN(credits)) return true;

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

function workloadScore(course, onboarding) {
   if (!onboarding) return 0;

   let score = 0;
   const credits = Number(course.credits);
   const level = String(course.level ?? "").toLowerCase();

   if (Number.isNaN(credits)) return score;

   if (onboarding.weeklyHours === "less-than-5") {
      if (credits <= 2) score += 15;
      if (level === "introductory") score += 10;
      if (level === "advanced" || level === "graduate") score -= 20;
   }

   if (onboarding.weeklyHours === "5-10") {
      if (credits <= 3) score += 10;
      if (level === "introductory") score += 8;
      if (level === "graduate") score -= 20;
   }

   if (onboarding.weeklyHours === "10-20") {
      if (credits >= 3) score += 8;
      if (level === "intermediate") score += 8;
   }

   if (onboarding.weeklyHours === "20-plus") {
      if (level === "advanced") score += 12;
      if (credits >= 3) score += 8;
   }

   return score;
}

function yearLevelScore(course, onboarding) {
   if (!onboarding?.year) return 0;

   const level = String(course.level ?? "").toLowerCase();

   switch (onboarding.year) {
      case "freshman":
         if (level === "introductory") return 18;
         if (level === "intermediate") return 5;
         if (level === "advanced" || level === "graduate") return -25;
         break;

      case "sophomore":
         if (level === "introductory") return 8;
         if (level === "intermediate") return 18;
         if (level === "advanced") return -10;
         if (level === "graduate") return -25;
         break;

      case "junior":
         if (level === "intermediate") return 15;
         if (level === "advanced") return 12;
         if (level === "introductory") return -5;
         if (level === "graduate") return -15;
         break;

      case "senior":
         if (level === "advanced") return 18;
         if (level === "intermediate") return 8;
         if (level === "introductory") return -10;
         if (level === "graduate") return -8;
         break;

      default:
         return 0;
   }

   return 0;
}

function countKeywordMatches(text, keywords = []) {
   let matches = 0;

   for (const keyword of keywords) {
      if (text.includes(String(keyword).toLowerCase())) {
         matches++;
      }
   }

   return matches;
}

function scoreCourse(course, courseRef, onboarding, userData) {
   if (!onboarding) return 0;

   if (userAlreadyHasCourse(courseRef, userData)) {
      return -Infinity;
   }

   if (!passesWorkload(course, onboarding)) {
      return -Infinity;
   }

   let score = 0;

   const category = getCourseCategory(course);
   const text = `${course.course_title ?? ""} ${course.description ?? ""}`.toLowerCase();

   const mainConfig = recommendationMap.mainInterest[onboarding.mainInterest];
   const subConfig = recommendationMap.subInterest[onboarding.subInterest];
   const styleConfig = recommendationMap.styleInterest[onboarding.styleInterest];

   if (mainConfig?.categories?.includes(category)) {
      score += mainConfig.score;
   }

   if (subConfig?.categories?.includes(category)) {
      score += subConfig.subjectScore;
   }

   if (subConfig?.keywords) {
      const matches = countKeywordMatches(text, subConfig.keywords);
      score += matches * subConfig.keywordScore;
   }

   if (styleConfig?.keywords) {
      const matches = countKeywordMatches(text, styleConfig.keywords);
      score += matches * styleConfig.keywordScore;
   }

   score += workloadScore(course, onboarding);
   score += yearLevelScore(course, onboarding);

   return score;
}

/*
   Main function I call from dashboard.js.

   coursesInput can be:
   - Map: key = "CS-1300", value = course object
   - Array: course objects

   Returns:
   - ["CS-1300", "BIO-3313", "AC-2301"]
*/
export function getRecommendedCourseRefs(coursesInput, userData, limit = 10) {
   const onboarding = userData?.on_boarding;

   if (!onboarding) {
      console.warn("No onboarding data found for user.");
      return [];
   }

   const scoredCourses = [];

   /* Check if course list is a map */
   if (coursesInput instanceof Map) {
      for (const [courseRef, course] of coursesInput.entries()) {
         const score = scoreCourse(course, courseRef, onboarding, userData); /* scores course */

         /* if course has NO corilation, discard */
         if (score > 0) {
            scoredCourses.push({ courseRef, score });
         }
      }
   } else if (Array.isArray(coursesInput)) { /* if course list is an array */
      for (const course of coursesInput) {
         const courseRef = getCourseRef(course); /* produces AB-1010 */
         const score = scoreCourse(course, courseRef, onboarding, userData);

         /* if course has NO corilation, discard */
         if (score > 0) {
            scoredCourses.push({ courseRef, score });
         }
      }
   } else {
      console.error("Invalid coursesInput. Expected Map or Array.");
      return [];
   }

   /* Sort by score */
   scoredCourses.sort((a, b) => b.score - a.score);

   return scoredCourses
      .slice(0, limit) /* limit the list size to limit */
      .map(item => item.courseRef);
}