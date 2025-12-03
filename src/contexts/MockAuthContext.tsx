"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { UserRole } from "@/types";

interface MockAuthContextType {
  userId: string | null;
  userRole: UserRole | null;
  isAuthenticated: boolean;
  signIn: (role: UserRole) => void;
  signOut: () => void;
  claimApplication: (token: string) => void;
}

const MockAuthContext = createContext<MockAuthContextType | undefined>(
  undefined
);

export function MockAuthProvider({ children }: { children: React.ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedUserId = localStorage.getItem("mockUserId");
    const savedUserRole = localStorage.getItem("mockUserRole") as UserRole | null;

    if (savedUserId && savedUserRole) {
      setUserId(savedUserId);
      setUserRole(savedUserRole);
    }
  }, []);

  const signIn = (role: UserRole) => {
    const newUserId = `user_${Math.random().toString(36).substr(2, 9)}`;
    setUserId(newUserId);
    setUserRole(role);

    localStorage.setItem("mockUserId", newUserId);
    localStorage.setItem("mockUserRole", role);
  };

  const signOut = () => {
    setUserId(null);
    setUserRole(null);
    localStorage.removeItem("mockUserId");
    localStorage.removeItem("mockUserRole");
  };

  const claimApplication = (token: string) => {
    // Store claimed application
    const claimed = JSON.parse(localStorage.getItem("claimedApplications") || "{}");
    claimed[token] = userId;
    localStorage.setItem("claimedApplications", JSON.stringify(claimed));
  };

  return (
    <MockAuthContext.Provider
      value={{
        userId,
        userRole,
        isAuthenticated: !!userId,
        signIn,
        signOut,
        claimApplication,
      }}
    >
      {children}
    </MockAuthContext.Provider>
  );
}

export function useMockAuth() {
  const context = useContext(MockAuthContext);
  if (context === undefined) {
    throw new Error("useMockAuth must be used within a MockAuthProvider");
  }
  return context;
}
