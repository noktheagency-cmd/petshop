import { describe, expect, it } from "vitest";
import { createSession, hashPassword, verifySession } from "../lib/auth";

describe("auth helpers", () => {
  it("hashes password deterministically", () => {
    expect(hashPassword("secret", "site")).toBe(hashPassword("secret", "site"));
    expect(hashPassword("secret", "site")).not.toBe(hashPassword("secret2", "site"));
  });

  it("creates and verifies a valid site session", () => {
    const token = createSession("tester", "site");
    expect(verifySession(token, "site")).toEqual({ username: "tester", scope: "site" });
  });
});
