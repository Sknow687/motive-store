import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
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

// Paste your Google OAuth 2.0 Web Client ID (Firebase Console -> Authentication -> Sign-in method -> Google -> Web SDK configuration)
export const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  "667386414588-YOUR_OAUTH_CLIENT_ID.apps.googleusercontent.com";

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export function getGoogleOAuthUrl(): string {
  const nonce =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: window.location.origin,
    response_type: "token id_token",
    scope: "openid email profile",
    prompt: "select_account",
    nonce,
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export async function signOutFirebase(): Promise<void> {
  if (!auth.currentUser) return;
  try {
    await firebaseSignOut(auth);
  } catch {
    // Ignore Firebase sign-out errors
  }
}
