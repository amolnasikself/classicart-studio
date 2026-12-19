import { z } from "zod";

import { INQUIRY_OPTIONS } from "./site";

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name")
    .max(100, "Name must be under 100 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters")
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Please enter a valid email"),
  product: z.string().refine((v) => INQUIRY_OPTIONS.includes(v), "Please choose a product"),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
  /** Hidden field a person leaves empty. */
  trap: z.string().max(200),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
