"use client";
import React from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { authClient } from "@/lib/auth-client";

export default function UserAvatar() {
  const { data: session } = authClient.useSession();

  if (!session) {
    return (
      <Avatar className="h-8 w-8">
        <AvatarFallback className="text-xs">...</AvatarFallback>
      </Avatar>
    );
  }

  return (
    <Avatar className="h-8 w-8">
      <AvatarFallback className="text-xs">
        {session?.user.email[0].toUpperCase() +
          session?.user.email[1].toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
