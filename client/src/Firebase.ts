import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "key",
    authDomain: "dafa",
    projectId: "fdsf",
    storageBucket: "fjakdfj",
    messagingSenderId: "agadf",
    appId: "fafaf",
    measurementId: "adfasf"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;