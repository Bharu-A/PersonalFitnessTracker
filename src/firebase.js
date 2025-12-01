// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//     apiKey: "YOUR_API_KEY",
//     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
//     projectId: "YOUR_PROJECT_ID",
//     storageBucket: "YOUR_PROJECT_ID.appspot.com",
//     messagingSenderId: "SENDER_ID",
//     appId: "APP_ID"
// };

// Initialize Firebase
// We wrap this in a try-catch or check to prevent crashing if config is invalid
let app, db, auth;

// try {
//     app = initializeApp(firebaseConfig);
//     db = getFirestore(app);
//     auth = getAuth(app);
// } catch (e) {
//     console.warn("Firebase config missing or invalid. Cloud sync disabled.");
// }

export { db, auth };
