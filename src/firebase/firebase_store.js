import { doc, setDoc } from "firebase/firestore";
import { fb_firestore } from "./firebase_init";

export async function add_user(userCreds) {
   alert("Attempting...")
   await setDoc(doc(fb_firestore, "users", "userCreds.user.uid"), {
      dislayname: "userCreds.dislayname",
      email: "userCreds.email"
   });
}