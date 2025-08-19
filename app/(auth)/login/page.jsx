import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import LoginForm from "./_components/LoginForm";

export default function Login() {
  return (
    <Card>
      <CardHeader className="space-y-1 pb-2">
        <CardTitle className="text-xl text-center">Welcome back</CardTitle>
      </CardHeader>
      <CardContent>
        <LoginForm />
      </CardContent>
    </Card>
  );
}
