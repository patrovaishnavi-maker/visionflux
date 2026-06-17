
"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useUser, useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { LoginDialog } from "@/components/auth/LoginDialog";
import { User, LogIn } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import type { UserProfile as UserProfileType } from "@/lib/types";
import { doc } from "firebase/firestore";

export function UserProfile() {
  const { user, isUserLoading, signOut } = useUser();
  const [isLoginDialogOpen, setIsLoginDialogOpen] = React.useState(false);

  const firestore = useFirestore();
  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, "users", user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfileType>(userDocRef);


  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Failed to sign out", error);
    }
  };

  const getInitials = (displayName?: string | null) => {
    if (!displayName) return <User className="h-5 w-5" />;
    return displayName.charAt(0).toUpperCase();
  };

  if (isUserLoading || (user && isProfileLoading)) {
    return <Skeleton className="h-8 w-20" />;
  }

  if (!user) {
    return (
      <>
        <Button onClick={() => setIsLoginDialogOpen(true)} variant="ghost">
          <LogIn className="mr-2 h-4 w-4" />
          Login
        </Button>
        <LoginDialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen} />
      </>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
             <AvatarImage src={userProfile?.photoURL ?? user?.photoURL ?? undefined} alt={userProfile?.displayName ?? user?.displayName ?? "User profile picture"} />
            <AvatarFallback>
              {getInitials(userProfile?.displayName ?? user?.displayName)}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userProfile?.displayName || user?.displayName || "My Account"}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
