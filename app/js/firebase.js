
// "use client";  

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyAlaQWHnMTE8ueC0_kzoC5Ch6wfrxxLTRo",
//   authDomain: "perspective-innovators.firebaseapp.com",
//   projectId: "perspective-innovators",
//   storageBucket: "perspective-innovators.appspot.com",
//   messagingSenderId: "308881498374",
//   appId: "1:308881498374:web:1ad7138788b2184e2e3e87",
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getFirestore(app);



"use client";  

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDYcwXlswL0-e84DYJo6NWzjvIapN6EecM",
  authDomain: "perspective-innovators-c9ce3.firebaseapp.com",
  projectId: "perspective-innovators-c9ce3",
  storageBucket: "perspective-innovators-c9ce3.firebasestorage.app",
  messagingSenderId: "1061822058248",
  appId: "1:1061822058248:web:e32cb3c4550694754966bd",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);