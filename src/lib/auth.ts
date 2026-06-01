import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export type User = { name: string; organization: string; email: string; password: string };

const SESSION_KEY = "vc_session";

export async function checkUserExists(email: string): Promise<boolean> {
  const docSnap = await getDoc(doc(db, "users", email));
  return docSnap.exists();
}

export async function saveUser(u: User) {
  await setDoc(doc(db, "users", u.email), u);
}

export async function findUser(email: string, password: string): Promise<User | null> {
  const docSnap = await getDoc(doc(db, "users", email));
  if (docSnap.exists()) {
    const user = docSnap.data() as User;
    if (user.password === password) {
      return user;
    }
  }
  return null;
}

export function setSession(u: User) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(u));
}

export function getSession(): User | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch { return null; }
}

export function clearSession() { localStorage.removeItem(SESSION_KEY); }

export async function updateSession(patch: Partial<User>) {
  const s = getSession();
  if (!s) return;
  const next = { ...s, ...patch };
  setSession(next);
  await setDoc(doc(db, "users", next.email), next);
}
