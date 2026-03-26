# EduGenie: Course-Recommendation-System-Web-Application 
[Project Document](https://docs.google.com/document/d/1ZM8Cx0Kxp-CI4gLTmjpXyI-xcx8hgY4OCqDgAwwmp2I/edit?tab=t.0#heading=h.8zh4z3v380fm)

# Firebase Documentations
[Firebase Project Documentation](https://firebase.google.com/docs/web/setup?_gl=1*abe54m*_up*MQ..&gclid=CjwKCAiA95fLBhBPEiwATXUsxMTCj0kGDNkiBGVUCq25EqFbOCHN0q4-1luO-2H04Z52L_y_tR1DxhoCo5EQAvD_BwE&gclsrc=aw.ds&gbraid=0AAAAADpUDOgnFHdLOApsDLME8PC_YtvKG)

[Firebase Authenication Documentation](https://firebase.google.com/docs/auth)

[Firestore Documentation](https://firebase.google.com/docs/firestore/manage-data/structure-data)


# How to clone and edit repo
This section will show you how to clone the repo and make changes to the files.

Make sure you have the following requirements installed on your computer.

**Requirements**
- [Git](https://git-scm.com/install/windows) - For cloning the repo and pushing changes.
- [NodeJS](https://nodejs.org/en/download/current) - For handling project dependencies.
- [VSCode](https://code.visualstudio.com/) - Or some other code editor for navigating project.
- Firebase Cli Installed from node js from the following command.
```bash
npm install -g firebase-tools
```

**Setup Project**

1. Clone the repo onto your local machine.
```bash
git clone https://github.com/samer23612/Course-Recommendation-System-Web-Application.git
```

2. Navigate into project directory.
```bash
cd Course-Recommendation-System-Web-Application
```

3. Install dependencies (this command is from node.js)
```bash
npm install
```

4. Run development build to see if everything installed.
```bash
npm run dev
```

5. If you want to enable firebase features such as authenication you'll need to run the emulators.
```bash
firebase emulators:start
```

Click the link from the output of the command or type http://localhost:5173 into your browsers address bar as this is where [vite](https://vite.dev/guide/) (installed with npm) hosts your dev server.

# Building for production

Building for production bundles/optimizes Java Script and html code. This isn't needed if you want to develop or add features.

1. Make sure you're in the root directory of the project.
```bash
cd Course-Recommendation-System-Web-Application
```

2. Run build command.
```bash
npm run build
```
This is will put all your bundled html, css, and java script code into the **dist** directory.

3. Run the preview server on your machine.
```bash
npm run preview
```
Just like **npm run dev** it will give you a link (http://localhost:5173) in the terminal, that link is where your preview server is running. Click it or type it into your browser's address bar to access the server!



# Project Structure
```bash
course-recommender_project/
│
├── publicFolder/ 
│   │
│   ├── index.html               # Landing page
│   ├── login.html               # Login / Register
│   ├── dashboard.html           # After-login landing page
│   ├── questionnaire.html       # Student preference form
│   ├── results.html             # Recommendation results
│   ├── catalog.html             # Browse all courses
│   ├── admin.html               # Admin course management (optional)
│   │
│   ├── assets/                  # Static resources
│   │   ├── css/
│   │   │   └── styles.css       # Custom styles (Bootstrap overrides)
│   │   ├── img/
│   │   │   └── logo.png         # Images, icons
│   │   └── fonts/               # (Optional)
│   │
│   ├── jsFolder/                # Client-side JavaScript
│   │   ├── firebase-init.js     # Firebase initialization
│   │   ├── auth.js              # Login / register logic
│   │   ├── guard.js             # Page access protection
│   │   ├── questionnaire.js     # Handle form input
│   │   ├── recommender.js       # Scoring & ranking logic
│   │   ├── results.js           # Display recommendations
│   │   ├── catalog.js           # Course browsing & search
│   │   └── admin.js             # Admin CRUD logic (optional)
│   │
│   └── favicon.ico
│
├── docsFolder/                        # Course submission materials
│   ├── proposal.docx            # Project proposal
│   ├── requirements.md          
│   ├── architecture.png         # System diagram
│   ├── uml/                     # UML diagrams
│   │   ├── use-case.png
│   │   └── er-diagram.png
│   ├── test-plan.xlsx           # Test cases
│   └── final-report.docx
│
├── data/                        # Non-production data
│   └── sample-courses.json      # Course seed data
│
├── firebase.json                # Firebase Hosting config
├── firestore.rules              # Firestore security rules
├── firestore.indexes.json       # Firestore indexes
├── README.md                    # Project overview
```

# Data Structure Example
```bash
/users/{userId} 
  - name: "Jane Doe"
  - email: "jane@example.com"
  
/courses/{courseId}
  - title: "Introduction to Firestore"
  - lessons: ["lesson1Id", "lesson2Id"]

/userResponses/{responseId} 
  - userId: "{userId}"
  - courseId: "{courseId}"
  - lessonId: "lesson1Id"
  - response: "User's detailed answer here"
  - timestamp: <Server Timestamp>


```

  For more information about Data Structure: [Firestore Documentation](https://firebase.google.com/docs/firestore/manage-data/structure-data)

