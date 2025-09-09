
// FIX: Using Firebase v8 compat libraries to fix module import errors.
import firebase from "firebase/compat/app";
import "firebase/compat/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// IMPORTANT: Replace this with your own Firebase project's configuration!
const firebaseConfig = {
  apiKey: "AIzaSyAtw83iByqFy7tAuVj-oGCh_SRrEZUldK0",
  authDomain: "turf-1-a7d20.firebaseapp.com",
  projectId:  "turf-1-a7d20",
  storageBucket: "turf-1-a7d20.firebasestorage.app",
  messagingSenderId: "1080430120389",
  appId: "1:1080430120389:web:e6facacecdc8c7b1500fac",
  measurementId: "G-0EQ35Q4Z91"

};

// Initialize Firebase, preventing re-initialization
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Initialize Firebase Authentication and get a reference to the service
export const auth = firebase.auth();
