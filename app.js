import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// የራስህን Firebase config እዚህ አስገባ (ከ firebase-config.js ውሰድ)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "dildiy-transport.firebaseapp.com",
  projectId: "dildiy-transport",
  storageBucket: "dildiy-transport.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// የነባር UI ቁጥጥሮች
const $ = (selector, root = document) => root.querySelector(selector);
const year = $('#year');
if (year) year.textContent = new Date().getFullYear();

const nav = $('#mainNav');
const menu = $('#menuToggle');
if (menu && nav) {
  menu.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

document.querySelectorAll('[data-dialog]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.dialog);
    if (target && typeof target.showModal === 'function') target.showModal();
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const searchForm = $('#searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', (event) => event.preventDefault());
}

// ምዝገባ (Register)
window.registerDildiyUser = async function ({ fullName, phone, email, password, role }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, "users", cred.user.uid), {
    fullName,
    phone,
    email,
    role: role || "customer",
    createdAt: serverTimestamp()
  });
  return cred.user;
};

// መግቢያ (Login)
window.loginDildiyUser = async function (email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
};
