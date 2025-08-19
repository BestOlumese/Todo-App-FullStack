import LogoutButton from "@/components/LogoutButton";
import { ToggleButton } from "@/components/ToggleButton";
import UserAvatar from "@/components/UserAvatar";
import React from "react";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">TodoZen</h1>
            <p className="text-sm text-muted-foreground">Welcome back! 👋</p>
          </div>

          <div className="flex items-center gap-3">
            <UserAvatar /> 
            <ToggleButton />
            <LogoutButton />
          </div>
        </div>
      </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
            {children}
        </main>
    </div>
  );
}
