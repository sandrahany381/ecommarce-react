import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .regex(/(?=.*\d)(?=.*[!@#$%^&*])/, "Include at least one number and one symbol"),
});

export type LoginType = z.infer<typeof LoginSchema>;

export const RegisterSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .regex(/(?=.*\d)(?=.*[!@#$%^&*])/, "Include at least one number and one symbol"),
    confirmPassword: z.string(),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian mobile number"),
    agreeToTerms: z.boolean().refine((checked) => checked, "Please agree to the terms"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterValues = z.infer<typeof RegisterSchema>;
