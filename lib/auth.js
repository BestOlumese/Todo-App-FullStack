import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// If your Prisma file is located elsewhere, you can change the path
import { PrismaClient } from "./generated/prisma";
import { emailOTP } from "better-auth/plugins/email-otp";
import { resend } from "./resend";

const prisma = new PrismaClient();
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        if (type === "sign-in") {
          await resend.emails.send({
            from: "TodoZen <onboarding@resend.dev>", // must be a verified sender
            to: email,
            subject: "Your OTP Code",
            html: `<p>Your verification code is: <strong>${otp}</strong></p>`,
          });
        }
      },
    }),
  ],
});
