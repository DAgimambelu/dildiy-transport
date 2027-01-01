/* Firebase web config is public and is not an admin credential.
 * Replace these placeholders with the Web App config from Firebase Console.
 * Never put service account JSON, payment secrets, or SMS keys in this file.
 */
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBESW5usHBykbS8Bu7gtARP1zavlcVDlDs",
  authDomain: "dildiy-transport.firebaseapp.com",
  projectId: "dildiy-transport",
  storageBucket: "dildiy-transport.firebasestorage.app",
  messagingSenderId: "44047821951",
  appId: "1:44047821951:web:3a1aff2f1ed859d855a34a",
  measurementId: "G-WZ8TVHQCG6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
