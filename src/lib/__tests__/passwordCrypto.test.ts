import { describe, it, expect } from "vitest";
import { Scrypt } from "lucia";
import { passwordCrypto } from "../../../convex/passwordCrypto";

const PASSWORDS = ["correct horse battery staple", "Ünïcödé-ﬁ-Å-密码"];

describe("passwordCrypto", () => {
  it.each(PASSWORDS)("verifies hashes produced by Lucia's Scrypt (%s)", async (password) => {
    const luciaHash = await new Scrypt().hash(password);
    expect(await passwordCrypto.verifySecret(password, luciaHash)).toBe(true);
    expect(await passwordCrypto.verifySecret(password + "x", luciaHash)).toBe(false);
  });

  it.each(PASSWORDS)("produces hashes Lucia's Scrypt accepts (%s)", async (password) => {
    const hash = await passwordCrypto.hashSecret(password);
    expect(hash).toMatch(/^[0-9a-f]{32}:[0-9a-f]{128}$/);
    expect(await new Scrypt().verify(hash, password)).toBe(true);
    expect(await new Scrypt().verify(hash, password + "x")).toBe(false);
  });

  it("rejects malformed hashes", async () => {
    expect(await passwordCrypto.verifySecret("pw", "")).toBe(false);
    expect(await passwordCrypto.verifySecret("pw", "a:b:c")).toBe(false);
  });
});
