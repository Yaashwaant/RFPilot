import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "./firebase";

export interface AuthSession {
  accessToken: string;
  userId: string;
  workspaceId: string;
  name: string;
  email: string;
}

const SESSION_KEY = "rfpBRAIN AI_website_session";
const TOKEN_KEY = "proposal_assistant_token";
const USER_KEY = "proposal_assistant_user";

export const PRODUCT_APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ??
  (typeof window !== "undefined" && window.location.port === "3001"
    ? "http://localhost:3000"
    : "");

export function buildProductLaunchUrl(session: AuthSession | null): string {
  const base = PRODUCT_APP_URL;
  if (!session) return `${base}/projects`;
  const params = new URLSearchParams({
    token: session.accessToken,
    user: JSON.stringify(session),
  });
  return `${base}/projects#${params.toString()}`;
}

function saveSession(data: {
  access_token: string;
  user_id: string;
  workspace_id: string;
  name: string;
  email: string;
}): AuthSession {
  const session: AuthSession = {
    accessToken: data.access_token,
    userId: data.user_id,
    workspaceId: data.workspace_id,
    name: data.name,
    email: data.email,
  };
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    localStorage.setItem(TOKEN_KEY, session.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(session));
    document.cookie = `proposal_assistant_token=${encodeURIComponent(session.accessToken)}; path=/; max-age=2592000; SameSite=Lax`;
  }
  return session;
}

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  document.cookie =
    "proposal_assistant_token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}

async function exchangeFirebaseToken(user: User): Promise<AuthSession> {
  const idToken = await user.getIdToken(true);
  const res = await fetch("/api/auth/firebase", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });

  if (!res.ok) {
    let message = "Authentication failed.";
    try {
      const errData = await res.json();
      message = errData?.detail?.error?.message || errData?.detail || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  const data = await res.json();
  return saveSession(data);
}

export async function signInWithGoogle(): Promise<AuthSession> {
  const { auth, googleProvider } = await getFirebaseAuth();
  const result = await signInWithPopup(auth, googleProvider);
  return exchangeFirebaseToken(result.user);
}

export async function signUpWithEmail(
  email: string,
  pass: string,
  displayName: string
): Promise<AuthSession> {
  const { auth } = await getFirebaseAuth();
  const result = await createUserWithEmailAndPassword(auth, email, pass);
  if (displayName) {
    try {
      await updateProfile(result.user, { displayName });
    } catch {
      // non-fatal
    }
  }
  return exchangeFirebaseToken(result.user);
}

export async function signInWithEmail(
  email: string,
  pass: string
): Promise<AuthSession> {
  const { auth } = await getFirebaseAuth();
  const result = await signInWithEmailAndPassword(auth, email, pass);
  return exchangeFirebaseToken(result.user);
}

export async function signOutUser(): Promise<void> {
  try {
    const { auth } = await getFirebaseAuth();
    await fbSignOut(auth);
  } catch {
    // ignore if firebase not initialized
  }
  clearStoredSession();
}

export async function loginWithDemoUser(): Promise<AuthSession> {
  const res = await fetch("/api/auth/seed-dev", { method: "POST" });
  if (!res.ok) {
    throw new Error(
      "Could not reach backend API on port 8000. Start with `npm run dev:all`."
    );
  }
  const data = await res.json();
  return saveSession(data);
}
