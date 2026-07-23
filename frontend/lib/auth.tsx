"use client";

import Cookies from "js-cookie";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { api } from "./api";

interface AuthUser {
  fullName: string;
  email: string;
  roles: string[];
}

interface AuthResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string, isMinor: boolean, parentalConsentGiven: boolean) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = Cookies.get("hfi_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        /* ignore malformed cookie */
      }
    }
    setLoading(false);
  }, []);

  function persist(res: AuthResponse) {
    Cookies.set("hfi_access_token", res.accessToken, { expires: 1 });
    Cookies.set("hfi_refresh_token", res.refreshToken, { expires: 30 });
    const authUser = { fullName: res.fullName, email: res.email, roles: res.roles };
    Cookies.set("hfi_user", JSON.stringify(authUser), { expires: 30 });
    setUser(authUser);
  }

  async function login(email: string, password: string) {
    const res = await api.post<AuthResponse>("/api/auth/login", { email, password });
    persist(res);
  }

  async function register(
    fullName: string,
    email: string,
    password: string,
    isMinor: boolean,
    parentalConsentGiven: boolean
  ) {
    const res = await api.post<AuthResponse>("/api/auth/register", {
      fullName,
      email,
      password,
      isMinor,
      parentalConsentGiven,
    });
    persist(res);
  }

  function logout() {
    Cookies.remove("hfi_access_token");
    Cookies.remove("hfi_refresh_token");
    Cookies.remove("hfi_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
