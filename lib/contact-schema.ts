import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(2000, "Please keep it under 2000 characters"),
  website: z.string().optional(), // honeypot field, humans never see it
});

export type ContactValues = z.infer<typeof contactSchema>;