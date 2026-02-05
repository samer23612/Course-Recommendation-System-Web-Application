import { getAuth } from "firebase/auth";
import { get_fb_app } from "./firebase_init";

const fb_auth = getAuth(get_fb_app());
``