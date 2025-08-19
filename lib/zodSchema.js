import { z } from "zod"
 
export const loginSchema = z.object({
  email: z.email(),
});

export const otpSchema = z.object({
  otp: z.string().min(6, "OTP must be at least 6 characters long"),
});