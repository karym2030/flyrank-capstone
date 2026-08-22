import { describe, expect, it } from "vitest";
import { profileSchema } from "./profile";
import { settingsSchema } from "./settings";

describe("settingsSchema", () => {
  it("accepts a valid email and password", () => {
    expect(
      settingsSchema.safeParse({
        email: "user@example.com",
        password: "password123",
      }).success,
    ).toBe(true);
  });

  it("rejects malformed email and short passwords", () => {
    const result = settingsSchema.safeParse({
      email: "not-an-email",
      password: "short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toContain(
        "Please enter a valid email address",
      );
      expect(result.error.flatten().fieldErrors.password).toContain(
        "Password must be at least 8 characters long",
      );
    }
  });
});

describe("profileSchema", () => {
  it("rejects usernames containing spaces", () => {
    const result = profileSchema.safeParse({
      username: "invalid name",
      email: "user@example.com",
      bio: "",
      avatarUrl: "",
    });

    expect(result.success).toBe(false);
  });
});