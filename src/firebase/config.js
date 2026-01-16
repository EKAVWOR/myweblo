// // // src/firebase/config.js
// // import { initializeApp } from "firebase/app";
// // import { getAuth } from "firebase/auth";
// // import { getFirestore } from "firebase/firestore";
// // import { getStorage } from "firebase/storage";

// // const firebaseConfig = {
// //   apiKey: "AIzaSyDipCmP53UEKf2X0fFQ59bpo5-8x1rlJUE",
// //   authDomain: "myweblo.firebaseapp.com",
// //   projectId: "myweblo",
// //   storageBucket: "myweblo.appspot.com", // <-- fixed
// //   messagingSenderId: "1073337378886",
// //   appId: "1:1073337378886:web:d33e3c84bc6fdbcb2ec247",
// //   measurementId: "G-J3H85PW683"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);

// // // Export Firebase services
// // export const auth = getAuth(app);
// // export const db = getFirestore(app);
// // export const storage = getStorage(app);

// // src/firebase/config.js
// import { initializeApp, getApps, getApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// const firebaseConfig = {
//   apiKey: "AIzaSyDipCmP53UEKf2X0fFQ59bpo5-8x1rlJUE",
//   authDomain: "myweblo.firebaseapp.com",
//   projectId: "myweblo",
//   storageBucket: "myweblo.appspot.com", // <-- fixed
//   messagingSenderId: "1073337378886",
//   appId: "1:1073337378886:web:d33e3c84bc6fdbcb2ec247",
//   measurementId: "G-J3H85PW683"
// };

// // Avoid re-initializing Firebase in React (Hot Reload safe)
// const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// // Services
// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export const storage = getStorage(app);

// export default app;

// src/firebase/config.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// NOTE: You said you want to avoid Firebase Storage issues.
// So we are NOT exporting getStorage() anymore.
// Use Cloudinary for images and store the URL in Firestore.

const firebaseConfig = {
 apiKey: "AIzaSyDipCmP53UEKf2X0fFQ59bpo5-8x1rlJUE",
  authDomain: "myweblo.firebaseapp.com",
  projectId: "myweblo",
  storageBucket: "myweblo.appspot.com", // <-- fixed
  messagingSenderId: "1073337378886",
  appId: "1:1073337378886:web:d33e3c84bc6fdbcb2ec247",
  measurementId: "G-J3H85PW683"
};

// Helpful error if env vars are missing
if (!firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
  throw new Error(
    "Missing Firebase env vars. Check your .env file (VITE_FIREBASE_*) and restart the dev server."
  );
}

// Hot-reload safe init
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;