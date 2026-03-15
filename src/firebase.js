import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
	apiKey: "AIzaSyCd2laUabcno04dYyj1ZDHCakiBM6_1puo",
	authDomain: "stuff-it-js.firebaseapp.com",
	projectId: "stuff-it-js",
	storageBucket: "stuff-it-js.firebasestorage.app",
	messagingSenderId: "518466281622",
	appId: "1:518466281622:web:b70dfed666f517d5c322b7",
	measurementId: "G-CW3WZ1F9B5",
};

const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Google provider
export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);
export const storage = getStorage(app);
