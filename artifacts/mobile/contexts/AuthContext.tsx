import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "customer" | "vendor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  walletBalance?: number;
  businessName?: string;
  kycStatus?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: Record<string, User> = {
  "customer@demo.com": {
    id: "u1",
    name: "Chidi Okafor",
    email: "customer@demo.com",
    role: "customer",
    walletBalance: 15000,
    kycStatus: "verified",
  },
  "vendor@demo.com": {
    id: "u2",
    name: "Adaeze Fashion",
    email: "vendor@demo.com",
    role: "vendor",
    businessName: "Adaeze Fashion Hub",
    walletBalance: 84500,
    kycStatus: "verified",
  },
  "admin@demo.com": {
    id: "u3",
    name: "Platform Admin",
    email: "admin@demo.com",
    role: "admin",
    walletBalance: 0,
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem("@auth_user").then((stored) => {
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch {}
      }
      setIsLoading(false);
    });
  }, []);

  const login = async (email: string, _password: string) => {
    const mockUser = MOCK_USERS[email.toLowerCase()];
    if (!mockUser) {
      throw new Error("Invalid credentials. Try customer@demo.com or vendor@demo.com");
    }
    setUser(mockUser);
    await AsyncStorage.setItem("@auth_user", JSON.stringify(mockUser));
  };

  const register = async (name: string, email: string, _password: string, role: UserRole) => {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
      walletBalance: 0,
      kycStatus: "pending",
      businessName: role === "vendor" ? `${name}'s Store` : undefined,
    };
    setUser(newUser);
    await AsyncStorage.setItem("@auth_user", JSON.stringify(newUser));
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("@auth_user");
  };

  const switchRole = (role: UserRole) => {
    if (!user) return;
    const updated = { ...user, role };
    setUser(updated);
    AsyncStorage.setItem("@auth_user", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
