// ./js/firebase.config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBBffIvxKtcfqmKxeJjatZ-D6sglDzTt9c",
  authDomain: "practice-project-e6923.firebaseapp.com",
  projectId: "practice-project-e6923",
  storageBucket: "practice-project-e6923.appspot.com",
  messagingSenderId: "258448520652",
  appId: "1:258448520652:web:c2a19fa188bc057010d969"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider(); // Google login provider
const db = getFirestore(app);

export { auth, db, provider };
