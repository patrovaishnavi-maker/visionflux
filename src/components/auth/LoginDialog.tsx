"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, type UserCredential } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore, useAuth } from "@/firebase";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AgeGroup } from "@/lib/types";
import { ageGroups } from "@/lib/data";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup | "">("");
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();


  const handleSuccess = async (userCredential: UserCredential) => {
    if (isSignUp) {
      if (!firestore) {
        setError("Firestore is not available.");
        return;
      }
      try {
        await setDoc(doc(firestore, "users", userCredential.user.uid), {
          id: userCredential.user.uid,
          displayName,
          email: userCredential.user.email,
          ageGroup,
          registrationDate: new Date().toISOString(),
          photoURL: `https://i.pravatar.cc/150?u=${userCredential.user.uid}`,
        });
      } catch (firestoreError: any) {
        setError(`Failed to create user profile: ${firestoreError.message}`);
        return;
      }
    }
    onOpenChange(false);
  };

  const handleAuthAction = async () => {
    setError(null);
    setIsLoading(true);
    if (isSignUp && (!displayName || !ageGroup)) {
      setError("Please fill out all fields.");
      setIsLoading(false);
      return;
    }
    if (!auth) {
        setError("Authentication service is not available.");
        setIsLoading(false);
        return;
    }

    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await handleSuccess(userCredential);
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        await handleSuccess(userCredential);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); setError(null); }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isSignUp ? "Create an account" : "Log in"}</DialogTitle>
          <DialogDescription>
            {isSignUp ? "Enter your details to sign up." : "Enter your credentials to access your account."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {isSignUp && (
             <>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="displayName" className="text-right">
                  Name
                </Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="col-span-3"
                  placeholder="Your Name"
                />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                 <Label htmlFor="ageGroup" className="text-right">
                   I am a
                 </Label>
                 <Select onValueChange={(value) => setAgeGroup(value as AgeGroup)} value={ageGroup}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select your group" />
                    </SelectTrigger>
                    <SelectContent>
                      {ageGroups.map((group) => (
                        <SelectItem key={group.name} value={group.name}>
                          {group.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
               </div>
             </>
          )}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="password" className="text-right">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="col-span-3"
            />
          </div>
          {error && <p className="col-span-4 text-center text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button variant="ghost" onClick={() => setIsSignUp(!isSignUp)} disabled={isLoading}>
            {isSignUp ? "Already have an account?" : "Create an account"}
          </Button>
          <Button onClick={handleAuthAction} disabled={isLoading}>
            {isLoading ? "Processing..." : (isSignUp ? "Sign Up" : "Log In")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
