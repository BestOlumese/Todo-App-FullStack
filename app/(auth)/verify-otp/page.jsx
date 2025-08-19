import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import OTPForm from "./OTPForm";
import { redirect } from "next/navigation";

export default function VerifyOTP({ searchParams }) {
  const email = searchParams?.email || "";
  if (!email) {
    redirect("/login");
  }

  return (
    <Card>
      <CardHeader className="space-y-1 ">
        <CardTitle className="text-xl text-center">Verify OTP</CardTitle>
        <CardDescription className="text-center">
          Please enter the OTP sent to your email
        </CardDescription>
      </CardHeader>
      <CardContent>
        <OTPForm email={email} />
      </CardContent>
    </Card>
  );
}
