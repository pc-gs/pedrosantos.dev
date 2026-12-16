import { z } from "zod";

// Shared between the stationery and the API. Only the server chooses the recipient.
export const letterSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please sign your name.")
    .max(100)
    .refine(
      (name) =>
        !Array.from(name).some(
          (c) => c.charCodeAt(0) < 32 || /[\u007f\u2028\u2029]/.test(c),
        ),
      "Use a single line for your name.",
    ),
  email: z
    .string()
    .trim()
    .max(254)
    .email("Where can I write back? Check your email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(5000)
    .refine(
      (text) => !text.includes("\0"),
      "Please remove unsupported characters.",
    ),
});

export type Letter = z.infer<typeof letterSchema>;
