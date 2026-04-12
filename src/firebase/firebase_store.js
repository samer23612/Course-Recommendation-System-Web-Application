/* 
    firebase_store.js
    4-7-26

    Java Script file for handling writing to database it provides export functions to call 
    from pages. 
    Isaac C.
*/

import { doc, setDoc, updateDoc, getDocs, collection, getDoc, arrayUnion } from "firebase/firestore";
import { FB_FIRESTORE } from "./firebase_init";


export const ADD_ACTION = {
   TODO: "TODO",
   ENROLL: "ENROLL",
   COMPLETED: "COMPLETED"
}


export const USER_ROLE = {
   USER: "USER",
   ADMIN: "ADMIN"
}

/* Creates a new user in the database */
/* TODO: Improove security to where un-authed users cannot call function */
export async function create_user_entry(user_credentials) {
   const user = user_credentials.user;

   await setDoc(doc(FB_FIRESTORE, "users", user.uid), {
      role: USER_ROLE.USER,
      name: user.displayName,
      email: user.email,
      preferences: {
         first_interest: "",
         second_interest: "",
         hours: ""
      },
      courses: {
         enrolled: [],
         todo: [],
         completed: []
      }
   });
}

/* Gets the user data for use */
export async function FS_get_user(user_uid) {
   try {
      const user_ref = doc(FB_FIRESTORE, "users", user_uid);
      const user_snap = await getDoc(user_ref);

      if (!user_snap.exists()) {
         throw new Error("User does not exist!");
      }

      const user_data = user_snap.data();
      return user_data;
   } catch (error) { console.error(error); }
}

/* Adds a course to TODO, ENROLL, or COMPLETED field in database depending on add_action */
export async function FS_add_user_course_entry(user_uid, course_ref, add_action) {
   try {
      let field;
      const courseSnap = await getDoc(doc(FB_FIRESTORE, "courses", course_ref));

      if (!courseSnap.exists()) {
         throw new Error("Course does not exist.");
      }

      switch (add_action) {
         case ADD_ACTION.TODO:
            field = "courses.todo";
            break;
         case ADD_ACTION.ENROLL:
            field = "courses.enrolled";
            break;
         case ADD_ACTION.COMPLETED:
            field = "courses.completed";
            break;
         default:
            throw new Error("Invalid option.");
      }

      await updateDoc(doc(FB_FIRESTORE, "users", user_uid), {
         [field]: arrayUnion(course_ref)
      });
   } catch (error) { console.error(error); }
}

/* Returns the data of the course takes in course ID which looks like CS-2310 */
export async function FS_get_course_byId(course_id) {
   try {
      const course_ref = doc(FB_FIRESTORE, "courses", course_id);
      const snap = await getDoc(course_ref);
      const course_data = snap.data();

      return course_data;

   } catch (error) { console.error(error); }
}

/* Gets all subjects in the database this is for initializing filters */
export async function FS_get_subjects() {
   try {
      const snap = await getDocs(collection(FB_FIRESTORE, "courses"));

      const subjects = [
         ...new Set(
            snap.docs.map(doc => doc.data().subject)
         )
      ];

      return subjects.sort();
   } catch (error) {
      console.error(error);
      return [];
   }
}

/* Gets all the courses in the database, this is used for sotring them locally */
export async function FS_get_all_courses() {
   try {
      const snap = await getDocs(collection(FB_FIRESTORE, "courses"));

      const courses = snap.docs.map(doc => ({
         id: doc.id,        // e.g. "CS-1300" 
         ...doc.data()
      }));

      return courses;
   } catch (error) {
      console.error("Error fetching courses:", error);
      return [];
   }
}