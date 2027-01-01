import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBESW5usHBykbS8Bu7gtARP1zavlcVD1Ds",
  authDomain: "dildiy-transport.firebaseapp.com",
  projectId: "dildiy-transport",
  storageBucket: "dildiy-transport.firebasestorage.app",
  messagingSenderId: "44047821951",
  appId: "1:44047821951:web:3a1aff2f1ed859d855a34a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const $ = (selector, root = document) => root.querySelector(selector);

const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

const nav = $("#mainNav");
const menu = $("#menuToggle");
if (menu && nav) {
  menu.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.dialog);
    if (target && typeof target.showModal === "function") target.showModal();
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const searchForm = $("#searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", (event) => event.preventDefault());
}

window.registerDildiyUser = async function ({ fullName, phone, email, password, role }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, "users", cred.user.uid), {
    fullName: fullName || "",
    phone: phone || "",
    email,
    role: role || "customer",
    createdAt: serverTimestamp()
  });
  return cred.user;
};

window.loginDildiyUser = async function (email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  const snap = await getDoc(doc(db, "users", cred.user.uid));
  return { user: cred.user, profile: snap.exists() ? snap.data() : null };
};

window.logoutDildiyUser = async function () {
  await signOut(auth);
};

window.onDildiyAuthChange = function (callback) {
  return onAuthStateChanged(auth, callback);
};

function bindRegisterForm() {
  const forms = Array.from(document.querySelectorAll("dialog form, form"));
  const registerForm = forms.find((form) => form.closest("dialog")) || forms[0];
  if (!registerForm) return;

  const submitBtn = registerForm.querySelector('button[type="submit"], button:not([type="button"])');
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "ይመዝገቡ / Register";
  }

  registerForm.querySelectorAll("button, input, select").forEach((el) => {
    if (el.hasAttribute("disabled") && el.closest("dialog")) {
      el.removeAttribute("disabled");
    }
  });

  if (registerForm.dataset.dildiyBound === "true") return;
  registerForm.dataset.dildiyBound = "true";

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName =
      registerForm.querySelector('[name="fullName"], [name="name"], input[type="text"]')?.value?.trim() || "";
    const phone =
      registerForm.querySelector('[name="phone"], input[type="tel"]')?.value?.trim() || "";
    const email =
      registerForm.querySelector('[name="email"], input[type="email"]')?.value?.trim() || "";
    const password =
      registerForm.querySelector('[name="password"], input[type="password"]')?.value || "";
    const role =
      registerForm.querySelector('[name="role"], select')?.value || "customer";

    if (!email || password.length < 6) {
      alert("እባክዎ ትክክለኛ ኢሜይል እና ቢያንስ 6 ፊደል ያለው ፓስወርድ ያስገቡ።");
      return;
    }

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "እየተመዘገበ ነው...";
      }
      await window.registerDildiyUser({ fullName, phone, email, password, role });
      alert("ምዝገባ ተሳክቷል!");
      registerForm.closest("dialog")?.close();
      registerForm.reset();
    } catch (error) {
      alert(error?.message || "ምዝገባ አልተሳካም።");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "ይመዝገቡ / Register";
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindRegisterForm);
} else {
  bindRegisterForm();
}
