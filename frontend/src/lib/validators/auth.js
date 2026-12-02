import { z } from "zod";

// Mirrors backend/src/validators/auth.validators.js so users see the same rules
// before submitting. The backend still validates everything.

const email = z.string().trim().min(1, "Email is required").pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
    email,
    phone: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\+?[0-9\s-]{7,20}$/.test(v), "Enter a valid phone number"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .refine((v) => new TextEncoder().encode(v).length <= 72, "Password is too long")
      .refine((v) => /[A-Za-z]/.test(v) && /\d/.test(v), "Password must contain a letter and a number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
