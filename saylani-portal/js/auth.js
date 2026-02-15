// ./js/auth.js
import { auth, db, provider } from './firebase.config.js';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { doc, setDoc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

document.addEventListener('DOMContentLoaded', () => {
  let selectedRole = '';
  const studentBtn = document.getElementById('studentBtn');
  const adminBtn = document.getElementById('adminBtn');

  studentBtn?.addEventListener('click', () => {
    selectedRole = 'student';
    studentBtn.classList.add('active');
    adminBtn.classList.remove('active');
  });

  adminBtn?.addEventListener('click', () => {
    selectedRole = 'admin';
    adminBtn.classList.add('active');
    studentBtn.classList.remove('active');
  });

  // -------- REGISTER ----------
  document.getElementById('registerBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!selectedRole) return alert("⚠️ Select a role!");
    if (!email || !password) return alert("⚠️ Enter email and password");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      await setDoc(doc(db, "users", uid), {
        email,
        role: selectedRole,
        createdAt: serverTimestamp()
      });

      alert("✅ Registration successful! Logging in...");
      window.location.href = selectedRole === 'student' ? 'student-dashboard.html' : 'admin-dashboard.html';
    } catch (error) {
      console.error("❌ Registration error:", error.code, error.message);
      alert(error.message);
    }
  });

  // -------- LOGIN ----------
  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!selectedRole) return alert("⚠️ Select a role!");
    if (!email || !password) return alert("⚠️ Enter email and password");

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      const userSnap = await getDoc(doc(db, "users", uid));
      if (userSnap.exists()) {
        const role = userSnap.data().role;
        if (role !== selectedRole) return alert("⚠️ Role mismatch!");
      }

      window.location.href = selectedRole === 'student' ? 'student-dashboard.html' : 'admin-dashboard.html';
    } catch (error) {
      console.error("❌ Login error:", error.code, error.message);
      alert(error.message);
    }
  });

  // -------- GOOGLE LOGIN ----------
  document.getElementById('google-btn')?.addEventListener('click', async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const uid = user.uid;

      // Save role only if first time login
      const userSnap = await getDoc(doc(db, "users", uid));
      if (!userSnap.exists()) {
        await setDoc(doc(db, "users", uid), {
          email: user.email,
          role: selectedRole || 'student',
          createdAt: serverTimestamp()
        });
      }

      window.location.href = selectedRole === 'admin' ? 'admin-dashboard.html' : 'student-dashboard.html';
    } catch (error) {
      console.error("❌ Google login error:", error);
      alert(error.message);
    }
  });
});
