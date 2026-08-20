import * as z from "zod";

export const profileSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  email: z.string().email("Please enter a valid email address"),
  bio: z
    .string()
    .max(160, "Bio must be at most 160 characters")
    .optional()
    .or(z.literal("")),
  avatarUrl: z
    .string()
    .url("Please enter a valid URL for the avatar")
    .optional()
    .or(z.literal("")),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
