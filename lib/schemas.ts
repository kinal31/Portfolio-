import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name (2+ characters)"),
  email: z.email("Please enter a valid email address"),
  subject: z.string().min(3, "Please add a subject (3+ characters)"),
  message: z.string().min(10, "Please write at least 10 characters"),
  // Honeypot — hidden from humans, bots that fill it are ignored.
  website: z.string().max(0).or(z.literal("")).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
