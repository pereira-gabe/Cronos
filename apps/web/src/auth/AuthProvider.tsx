import AsyncStorage from "@react-native-async-storage/async-storage";
import { ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DUMMY_USER } from "./dummy";
import { normalizeEmail } from "./validate";

// FIXME(prototype): all authentication here is simulated in the browser. There is no server,
// token, or encryption. When integrating the backend, replace signIn/signUp with API calls
// (TODO(api): POST /auth/login, POST /auth/register) and store the session in a JWT + refresh token.

export type User = { name: string; email: string };
export type AuthResult = { ok: true } | { ok: false; error: string };

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => void;
};

const SESSION_KEY = "cronos-session";

// FIXME(prototype): session in localStorage with only name and email (never the password).
// In production the session comes from the backend (httpOnly cookie or JWT), not from localStorage.
async function readSession(): Promise<User | null> {
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<User>;
    return typeof data.name === "string" && typeof data.email === "string" ? { name: data.name, email: data.email } : null;
  } catch {
    return null;
  }
}

function writeSession(user: User | null) {
  if (user) AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user)).catch(() => {});
  else AsyncStorage.removeItem(SESSION_KEY).catch(() => {});
}

// FIXME(prototype): created accounts only live in this tab's memory and disappear on page reload.
const registered = new Map<string, { name: string; password: string }>();

// FIXME(prototype): artificial delay to show the loading state. It goes away with the real API.
const fakeLatency = () => new Promise<void>((resolve) => setTimeout(resolve, 450));

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    readSession().then((u) => {
      if (mounted) {
        setUser(u);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const start = useCallback((next: User) => {
    writeSession(next);
    setUser(next);
  }, []);

  const signIn = useCallback<AuthContextValue["signIn"]>(
    async (rawEmail, password) => {
      await fakeLatency();
      const email = normalizeEmail(rawEmail);

      if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
        start({ name: DUMMY_USER.name, email });
        return { ok: true };
      }
      const account = registered.get(email);
      if (account && account.password === password) {
        start({ name: account.name, email });
        return { ok: true };
      }
      return { ok: false, error: "Email ou senha incorretos. Confira os dados e tente de novo." };
    },
    [start],
  );

  const signUp = useCallback<AuthContextValue["signUp"]>(
    async (name, rawEmail, password) => {
      await fakeLatency();
      const email = normalizeEmail(rawEmail);

      if (email === DUMMY_USER.email || registered.has(email)) {
        return { ok: false, error: "Já existe uma conta com este email. Entre ou use outro email." };
      }
      registered.set(email, { name: name.trim(), password });
      start({ name: name.trim(), email });
      return { ok: true };
    },
    [start],
  );

  const signOut = useCallback(() => {
    writeSession(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut }), [user, loading, signIn, signUp, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
