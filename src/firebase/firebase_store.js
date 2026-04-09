/* 
    firebase_store.js
    4-7-26

    Java Script file for handling writing to database it provides export functions to call 
    from pages. 
    Isaac C.
*/

import { doc, setDoc, updateDoc, getDocs, collection } from "firebase/firestore";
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


export async function add_user_course_entry(user_uid, course_ref, add_action) {
   let field;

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
}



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
      console.log(error);
      return [];
   }
}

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