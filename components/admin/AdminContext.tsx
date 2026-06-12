"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api } from "@/lib/client-api";

interface AdminContextValue {
  isAdmin: boolean;
  isReady: boolean;
  login: (password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    api.admin
      .me()
      .then(({ isAdmin: admin }) => setIsAdmin(admin))
      .catch(() => setIsAdmin(false))
      .finally(() => setHydrated(true));
  }, []);

  const login = useCallback(async (password: string): Promise<boolean> => {
    try {
      const result = await api.admin.login(password);
      if (result.success) {
        setIsAdmin(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.admin.logout();
    } catch (err) {
      console.error(err);
    } finally {
      setIsAdmin(false);
    }
  }, []);

  return (
    <AdminContext.Provider
      value={{
        isAdmin: hydrated ? isAdmin : false,
        isReady: hydrated,
        login,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return context;
}
