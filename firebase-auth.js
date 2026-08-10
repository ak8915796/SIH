// firebase-auth.js - Client-side Firebase OAuth (Google / GitHub) for Udyog Saarthi
// Load this file with:  <script type="module" src="firebase-auth.js"></script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// 1. Firebase Configuration (Replace placeholders with your Firebase Console keys)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "udyog-saarthi.firebaseapp.com",
  projectId: "udyog-saarthi",
  storageBucket: "udyog-saarthi.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase App & Auth
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Initialize OAuth Providers
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

// Request additional scopes if required
googleProvider.addScope("email");
googleProvider.addScope("profile");
githubProvider.addScope("user:email");

/**
 * Handles Google Login via Popup
 */
export async function continueWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    console.log("Google Login Successful:", user);
    handleSuccessfulLogin(user, "Google");
  } catch (error) {
    handleAuthError(error, "Google");
  }
}

/**
 * Handles GitHub Login via Popup
 */
export async function continueWithGithub() {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;

    console.log("GitHub Login Successful:", user);
    handleSuccessfulLogin(user, "GitHub");
  } catch (error) {
    handleAuthError(error, "GitHub");
  }
}

/**
 * Processes successful user authentication, pre-fills form fields and
 * bridges the OAuth session into Udyog Saarthi's localStorage auth system
 * (users, currentUser, loggedIn) so the rest of the app works as expected.
 * @param {Object} user - Firebase User object
 * @param {string} providerName - Name of provider used
 */
function handleSuccessfulLogin(user, providerName) {
  // Pre-fill existing registration fields if elements exist on page
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");

  if (nameInput && user.displayName) nameInput.value = user.displayName;
  if (emailInput && user.email) emailInput.value = user.email;

  // Persist minimal user session details locally
  sessionStorage.setItem("udyog_user", JSON.stringify({
    uid: user.uid,
    name: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    provider: providerName
  }));

  // --- Bridge into the existing Udyog Saarthi auth system ---
  const email = (user.email || "").toLowerCase().trim();
  const name = user.displayName || (email ? email.split("@")[0] : "User");

  let users = [];
  try { users = getUsers(); } catch (e) { users = []; }

  let existing = null;
  try {
    existing = users.find(function (u) {
      return String(u.email || "").toLowerCase() === email;
    });
  } catch (e) { existing = null; }

  const now = new Date().toISOString();
  const safeUser = {
    name: name,
    email: email || "user-" + Date.now() + "@oauth.local",
    role: "seeker",
    provider: providerName,
    photo: user.photoURL || "",
    created: existing ? existing.created : now
  };

  if (existing) {
    // Update existing record with OAuth info (keeps password for email login)
    existing.name = existing.name || name;
    existing.provider = providerName;
    existing.photo = existing.photo || user.photoURL || "";
  } else {
    users.push(safeUser);
  }

  try { saveUsers(users); } catch (e) { /* ignore */ }

  // Set the app-wide session used by nav.js, jobs.js, apply.js, profile.js
  localStorage.setItem("currentUser", JSON.stringify(safeUser));
  localStorage.setItem("loggedIn", "true");

  // Keep the profile record in sync so apply/profile pages auto-fill
  try {
    const profile = JSON.parse(localStorage.getItem("profile") || "{}");
    profile.email = safeUser.email;
    profile.name = profile.name || name;
    if (user.photoURL) profile.photo = profile.photo || user.photoURL;
    localStorage.setItem("profile", JSON.stringify(profile));
  } catch (e) { /* ignore */ }

  // Log to the IndexedDB database
  if (window.DB) {
    window.DB.syncCollection("users");
    window.DB.syncCollection("profile");
    window.DB.logSession({
      email: safeUser.email,
      name: safeUser.name,
      role: safeUser.role,
      type: "login"
    });
    window.DB.logActivity({
      email: safeUser.email,
      name: safeUser.name,
      role: safeUser.role,
      type: "login",
      detail: "User logged in with " + providerName
    });
  }

  alert("Successfully authenticated with " + providerName + "! Redirecting to dashboard...");

  // Redirect based on role (OAuth users default to seeker)
  if (safeUser.role === "employer") location.href = "employer-dashboard.html";
  else if (safeUser.role === "admin") location.href = "admin-dashboard.html";
  else location.href = "index.html";
}

/**
 * Centralized Error Handling for Authentication Steps
 * @param {Object} error - Error object from Firebase
 * @param {string} providerName - Name of provider
 */
function handleAuthError(error, providerName) {
  console.error(providerName + " Auth Error:", error.code, error.message);

  switch (error.code) {
    case 'auth/popup-closed-by-user':
      alert('Login popup was closed before completing the sign-in.');
      break;
    case 'auth/account-exists-with-different-credential':
      alert('An account already exists with the same email address using a different sign-in provider.');
      break;
    case 'auth/popup-blocked':
      alert('Login popup was blocked by your browser. Please allow popups for this site.');
      break;
    case 'auth/invalid-api-key':
      alert('Firebase is not configured yet. Please set your Firebase API keys in firebase-auth.js.');
      break;
    default:
      alert('Authentication failed via ' + providerName + ': ' + error.message);
      break;
  }
}

/**
 * Global Auth State Observer
 */
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Active Session Detected:", user.email);
  } else {
    console.log("No active user session.");
  }
});

/**
 * User Sign Out Function
 */
export async function logoutUser() {
  try {
    await signOut(auth);
    sessionStorage.removeItem("udyog_user");
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    alert("Signed out successfully.");
    window.location.href = "login.html";
  } catch (error) {
    console.error("Logout Error:", error);
  }
}

// Attach OAuth handlers globally so existing HTML onclick attributes work directly
window.continueWithGoogle = continueWithGoogle;
window.continueWithGithub = continueWithGithub;
window.logoutUser = logoutUser;

