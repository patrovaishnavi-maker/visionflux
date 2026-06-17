
"use client";

import React, { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getAuth, onAuthStateChanged, signOut as firebaseSignOut, type User } from "firebase/auth";
import { app } from "@/firebase/config"; 
import { FirebaseClientProvider } from "@/firebase";

const AuthContext = createContext<{
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}>({
  user: null,
  loading: true,
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

// This AuthProvider is deprecated and will be removed.
// Please use FirebaseClientProvider and the useUser hook from `@/firebase`
export function AuthProvider({ children }: { children: ReactNode }) {
  console.warn("AuthProvider is deprecated. Please switch to FirebaseClientProvider.");
  return (
    <FirebaseClientProvider>
        {children}
    </FirebaseClientProvider>
  )
}
