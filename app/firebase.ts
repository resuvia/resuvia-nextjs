import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
 apiKey: "AIzaSyBFbNHBaICL9MZJgDfEhx-Sb-2gWovTckU",
 authDomain: "resuvia-fa9c2.firebaseapp.com",
  projectId: "resuvia-fa9c2",
  storageBucket: "resuvia-fa9c2.firebasestorage.app",
  messagingSenderId: "245787429033",
  appId: "1:245787429033:web:5f22470947e830fb7a01b8",
  measurementId: "G-V176N2SR7Y"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);