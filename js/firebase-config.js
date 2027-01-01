import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "THAY_API_KEY_CUA_NHOM",
  authDomain: "THAY_AUTH_DOMAIN",
  projectId: "THAY_PROJECT_ID",
  storageBucket: "THAY_STORAGE_BUCKET",
  messagingSenderId: "THAY_SENDER_ID",
  appId: "THAY_APP_ID"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);