// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcmTxMY2jhvK5t3_x_uyUCNVSwhWIzoCc",
  authDomain: "riverwood-ranch-491f1.firebaseapp.com",
  projectId: "riverwood-ranch-491f1",
  storageBucket: "riverwood-ranch-491f1.firebasestorage.app",
  messagingSenderId: "673512573008",
  appId: "1:673512573008:web:fae4b686e6be843c752955",
  measurementId: "G-T74TR6JP5F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };