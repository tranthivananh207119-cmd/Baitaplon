

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBBzEQB06fIW7iHsXXgUr_F876JZNxbn5A",
  authDomain: "baitaplon-a64a4.firebaseapp.com",
  projectId: "baitaplon-a64a4",
  storageBucket: "baitaplon-a64a4.firebasestorage.app",
  messagingSenderId: "592418040268",
  appId: "1:592418040268:web:2ceeb5f3d04e089d5f1569"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

console.log("Đã kết nối Firebase thành công!");
