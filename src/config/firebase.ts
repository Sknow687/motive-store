import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type UserCredential,
} from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyDIR0YTsquKdtwM8TB4P7J2eBbPqMilLGI",
  authDomain: "motive-303b2.firebaseapp.com",
  projectId: "motive-303b2",
  storageBucket: "motive-303b2.firebasestorage.app",
  messagingSenderId: "667386414588",
  appId: "1:667386414588:web:2432a1b538db53c384de79",
  measurementId: "G-FD8K13GH9Y",
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain);

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export async function signInWithGoogle(): Promise<UserCredential> {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutFirebase(): Promise<void> {
  if (!auth.currentUser) return;
  try {
    await firebaseSignOut(auth);
  } catch {
    // Ignore Firebase sign-out errors
  }
}
