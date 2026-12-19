import { scrypt } from "hash-wasm";

const SCRYPT_PARAMS = {
  costFactor: 16384,
  blockSize: 16,
  parallelism: 1,
  hashLength: 64,
  outputType: "hex",
} as const;

function deriveKey(password: string, salt: string) {
  return scrypt({ password: password.normalize("NFKC"), salt, ...SCRYPT_PARAMS });
}

function randomHexSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const passwordCrypto = {
  async hashSecret(password: string) {
    const salt = randomHexSalt();
    return `${salt}:${await deriveKey(password, salt)}`;
  },
  async verifySecret(password: string, hash: string) {
    const parts = hash.split(":");
    if (parts.length !== 2) return false;
    const [salt, key] = parts;
    return constantTimeEqual(await deriveKey(password, salt), key.toLowerCase());
  },
};
