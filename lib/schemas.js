import { z } from "zod";
import { CATEGORIES } from "@/lib/categories";

const categoryNames = CATEGORIES.map((c) => c.name);

export const RegisterBusinessSchema = z.object({
  name: z.string().trim().min(2, "Enter the business name (at least 2 characters)"),
  category: z.enum(categoryNames, { error: "Choose a category" }),
  area: z.string().trim().min(2, "Enter the area, e.g. Kista"),
  orgNumber: z
    .string()
    .trim()
    .regex(/^\d{6}-\d{4}$/, "Use the format XXXXXX-XXXX (6 digits, dash, 4 digits)"),
  // "English, Hindi" → ["English", "Hindi"]
  languages: z
    .string()
    .trim()
    .min(2, "Enter at least one language")
    .transform((value) => value.split(",").map((l) => l.trim()).filter(Boolean)),
  contact: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{7,15}$/, "Enter a valid phone or WhatsApp number"),
  ownerConsent: z.literal(true, { error: "The owner must agree to be listed" }),
});